/** Draws the walls of the tunnel behind the sections: rings of light. Used by components/Tunnel.tsx. */

interface TunnelFrame {
  /** Distance flown. 1 is the way from one section to the next */
  travel: number;
  /** 0 to 1: how far the camera is through the entrance */
  open: number;
  /** Height of the vanishing point, in pixels from the top of the screen */
  centre: number;
  /** 0 to 1: brightness */
  glow: number;
}

/** The nearest ring is this many times wider than the farthest */
const RANGE = 60;

const VERTEX = "attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }";

/* Everything is measured by depth: 0 at the vanishing point, 1 at the edge of the
   screen. Equal steps in depth are equal zooms, so flying only means adding to it. */
const FRAGMENT = `
precision highp float;
uniform vec2 centre;
uniform float reach;
uniform float pixel;
uniform float travel;
uniform float rim;
uniform float entrance;
uniform float glow;
uniform float light;
uniform vec3 accent;
uniform vec3 ink;

const float RANGE = ${RANGE.toFixed(1)};
const float RINGS = 9.0;

float line(float distance, float width) { return 1.0 - smoothstep(width - pixel, width + pixel, distance); }

vec4 over(vec4 below, vec3 color, float alpha) {
  alpha = clamp(alpha, 0.0, 1.0);
  return vec4(color * alpha, alpha) + below * (1.0 - alpha);
}

void main() {
  vec2 p = (gl_FragCoord.xy - centre) / reach;
  float r = max(length(p), 0.0001);
  float depth = log(r) / log(RANGE) + 1.0;
  vec4 color = vec4(0.0);

  if (depth > 0.0 && r < rim) {
    float fade = glow * min(1.0, max(0.0, 1.0 - depth) * 12.0);

    float ring = abs(fract((depth - travel) * RINGS + 0.5) - 0.5) / RINGS * log(RANGE) * r;
    color = over(color, accent, line(ring, r * 0.025) * fade * depth * depth * mix(0.16, 0.7, light));
    color = over(color, mix(accent, ink, light), line(ring, max(r * 0.0025, pixel * 0.5)) * fade * depth * depth * 0.8);
  }

  // The entrance: one bright ring that grows until it is wider than the screen
  if (entrance > 0.0) {
    float edge = abs(r - rim) / rim;
    color = over(color, accent, entrance * (0.75 * exp(-edge * edge * 1800.0) + 0.35 * exp(-edge * 14.0)));
    color = over(color, ink, entrance * 0.9 * line(edge * rim, max(rim * 0.005, pixel * 0.5)));
  }
  gl_FragColor = color;
}`;

const ease = (n: number) => n * n * (3 - 2 * n);

const connect = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: true, powerPreference: "low-power" });
  const program = gl?.createProgram();
  if (!gl || !program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Tunnel:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  // One triangle that covers the canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  return { gl, at: (name: string) => gl.getUniformLocation(program, name) };
};

/**
 * `depth` is how many times larger things get per 1 of travel, so the walls keep
 * pace with the sections. Without WebGL the walls are left out.
 */
export const createTunnel = (canvas: HTMLCanvasElement, depth: number) => {
  const connection = connect(canvas);
  const pace = Math.log(depth) / Math.log(RANGE);
  let blank = false;

  const recolor = () => {
    if (!connection) return;
    const { gl, at } = connection;
    const style = getComputedStyle(document.documentElement);
    for (const name of ["accent", "ink"]) {
      const [r, g, b] = style.getPropertyValue(`--c-${name}`).trim().split(/\s+/).map((channel) => Number(channel) / 255);
      gl.uniform3f(at(name), r, g, b);
    }
    gl.uniform1f(at("light"), style.colorScheme === "light" ? 1 : 0);
    blank = false;
  };

  const resize = () => {
    // Soft rings don't need a sharp screen's extra pixels
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width === width && canvas.height === height) return;
    canvas.width = width;
    canvas.height = height;
    connection?.gl.viewport(0, 0, width, height);
    blank = false;
  };

  const places = connection && {
    centre: connection.at("centre"),
    reach: connection.at("reach"),
    pixel: connection.at("pixel"),
    travel: connection.at("travel"),
    rim: connection.at("rim"),
    entrance: connection.at("entrance"),
    glow: connection.at("glow"),
  };

  const draw = ({ travel, open, centre, glow }: TunnelFrame) => {
    if (!connection || !places) return;
    // Nothing to see: draw the emptiness once, which also gets the shader ready before it is needed
    const hidden = open <= 0 || glow <= 0;
    if (hidden && blank) return;
    blank = hidden;

    const { gl } = connection;
    const reach = Math.hypot(canvas.width, canvas.height) * 0.56;
    gl.uniform2f(places.centre, canvas.width / 2, canvas.height - centre);
    gl.uniform1f(places.reach, reach);
    gl.uniform1f(places.pixel, 1 / reach);
    gl.uniform1f(places.travel, travel * pace);
    gl.uniform1f(places.rim, 1.35 * depth ** (ease(open) - 1));
    gl.uniform1f(places.entrance, hidden || open >= 1 ? 0 : Math.min(1, open * 6));
    gl.uniform1f(places.glow, hidden ? 0 : glow);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  recolor();
  return { draw, resize, recolor };
};
