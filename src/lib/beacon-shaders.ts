/**
 * The Beacon theme's sky, drawn entirely in code (see components/BeaconScene.tsx).
 * It is one tall world: a laptop on a hill at the bottom, storm clouds above it,
 * and a total eclipse on top. Scrolling tilts the camera from the hill to the disc.
 */

export const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

const SHARED = `
precision highp float;
uniform vec2 size;      // canvas, in pixels
uniform float time;     // seconds
uniform float lit;      // 0 = dark, 1 = light fully on
uniform float anchor;   // height of the summit on the first screen, 0 to 1
uniform float travel;   // 0 = looking at the hill, 1 = looking at the eclipse
uniform float zoom;     // 1 and up: moves into the dark of the disc
uniform vec3 accent;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float sum = 0.0, amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.1;
    amp *= 0.5;
  }
  return sum;
}
`;

/** Rounded, cauliflower-like billows: the nearest of a scatter of spheres, at three sizes */
const PUFFS = `
float billow(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float near = 1.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y);
    float h = hash(i + o);
    vec2 d = o + vec2(h, fract(h * 57.31)) - f;
    near = min(near, dot(d, d));
  }
  return 1.0 - near;
}
float puffs(vec2 p) {
  float sum = 0.5 * billow(p);
  p = mat2(1.7, 1.25, -1.25, 1.7) * p + 5.7;
  sum += 0.27 * billow(p);
  p = mat2(1.7, 1.25, -1.25, 1.7) * p + 9.2;
  sum += 0.16 * billow(p);
  p = mat2(1.7, 1.25, -1.25, 1.7) * p + 2.4;
  return sum + 0.09 * billow(p);
}
`;

export const SKY = `${SHARED}${PUFFS}
const float RIM = 1.05; // height of the disc's lowest point, just above the first screen

float box(vec2 p, vec2 half_) {
  vec2 d = abs(p) - half_;
  return max(d.x, d.y);
}
float ridge(float x, float seed, float rough) {
  return fbm(vec2(x * rough + seed, seed)) - 0.5;
}
void main() {
  vec2 uv = gl_FragCoord.xy / size.y; // on screen, in screen heights
  float aspect = size.x / size.y;
  uv.x -= 0.5 * aspect;
  float px = 1.5 / size.y;
  float radius = max(0.5 * aspect, 0.66); // on phones, taller than the screen
  // Ends with the top of the disc a little below the top of the screen
  vec2 p = vec2(uv.x, uv.y + travel * (RIM + 2.0 * radius - 0.87));
  float x = abs(p.x);
  float horizon = anchor - 0.05;
  float up = p.y - horizon;
  vec3 hot = mix(accent, vec3(1.0, 0.94, 0.84), 0.66);

  // Sky: warm at the horizon, violet black above
  vec3 col = mix(vec3(0.13, 0.1, 0.16), vec3(0.035, 0.035, 0.065), smoothstep(0.0, 0.4, up));
  col += accent * 0.5 * exp(-max(up, 0.0) * 13.0) * (0.35 + 0.65 * lit);

  // Eclipse
  if (p.y > 0.7) {
    vec2 c = (p - vec2(0.0, RIM + radius)) / zoom;
    float r = (length(c) - radius) * 0.47 / radius;
    float out_ = max(r, 0.0);
    // Hair-fine threads that fan out from the disc and bend as they go
    vec2 dir = c / max(length(c), 1e-4);
    float bend = (fbm(dir * 4.0 + 3.0) - 0.5) * r * 3.2;
    vec2 ray = dir + vec2(-dir.y, dir.x) * bend;
    float wide = fbm(ray * 5.0 + 11.0);
    float fine = fbm(ray * 34.0 + r * 3.0 - time * 0.02);
    float hair = fbm(ray * 105.0 + r * 5.0);
    float threads = smoothstep(0.3, 0.78, fine * 0.55 + hair * 0.5);
    float reachOut = exp(-out_ * mix(26.0, 6.5, smoothstep(0.3, 0.68, wide)));
    vec3 corona = mix(accent * 0.8, hot, exp(-out_ * 11.0)) * (threads * 1.15 * reachOut + 0.5 * exp(-out_ * 34.0));
    corona += hot * 1.2 * exp(-out_ * 320.0);
    corona *= smoothstep(0.7, 0.98, p.y); // gone before this block ends, so no edge shows
    vec3 disc = vec3(0.0431, 0.0353, 0.0471) + hot * 0.3 * exp(min(r, 0.0) * 130.0);
    float edge = 0.7 / size.y;
    col = mix(disc, col + corona * lit, smoothstep(-edge, edge, r));
  }

  // Storm clouds, in front of the disc and lit by its lower edge
  if (p.y > horizon && p.y < RIM + 0.42) {
    vec2 source = vec2(0.0, RIM - 0.01);
    vec2 q = vec2(p.x * 4.2 + time * 0.012, p.y * 6.6);
    q += (vec2(noise(q * 0.7 + 7.0), noise(q * 0.7 + 19.0)) - 0.5) * 0.4;
    vec2 toLight = normalize(source - p + 1e-4);
    float d = puffs(q);
    float dl = puffs(q + toLight * 0.13);
    float mass = fbm(vec2(p.x * 1.7 + 4.0, p.y * 3.4) + time * 0.004);
    // The bank dips in the middle and climbs at the sides, cradling the disc
    float crest = RIM - 0.07 + 0.24 * smoothstep(0.0, 0.9, x) + (d - 0.75) * 0.3 + (mass - 0.5) * 0.3;
    float body = smoothstep(0.42, 0.62, d * 0.5 + mass * 0.62 + (min(p.y, 1.0) - 0.78) * 0.55);
    body *= smoothstep(0.04, 0.34, up + (d - 0.6) * 0.3) * smoothstep(0.012, -0.012, p.y - crest);
    float near = exp(-length((p - source) * vec2(0.85, 2.1)) * 2.6) * lit;
    float face = clamp((d - dl) * 2.6, 0.0, 1.0);
    float lining = smoothstep(0.045, 0.0, crest - p.y) * step(p.y, crest + 0.02);
    vec3 cloud = mix(vec3(0.014, 0.014, 0.028), vec3(0.1, 0.092, 0.145), smoothstep(0.55, 0.95, d) * 0.8);
    cloud += vec3(0.07, 0.055, 0.09) * face;
    cloud += mix(accent, hot, near) * (face * face * near * 3.6 + lining * (0.2 + 1.1 * near) * lit * smoothstep(0.35, 0.85, d));
    cloud += accent * near * near * 0.22;
    col = mix(col, cloud, body);
    col += accent * near * near * 0.4 * smoothstep(0.1, -0.05, p.y - RIM);
  }

  // Beam: climbs from the laptop to the disc as the light comes on
  float top = anchor + 0.03;
  float reach = smoothstep(0.0, 0.02, top + lit * (RIM + 0.02 - top) - p.y) * smoothstep(-0.005, 0.01, p.y - top);
  float flicker = 0.95 + 0.05 * sin(time * 2.1 + p.y * 9.0);
  col += reach * flicker * (hot * 1.5 * exp(-x * 620.0) + accent * 0.85 * exp(-x * 120.0) + accent * 0.16 * exp(-x * 16.0));

  if (p.y < anchor + 0.25) {
    // Far ranges, hazier with distance
    for (int i = 0; i < 3; i++) {
      float n = float(i);
      float h = horizon + 0.035 - n * 0.055 + ridge(p.x, 4.0 + n * 9.0, 2.6 - n * 0.4) * (0.16 + n * 0.03);
      vec3 haze = mix(vec3(0.17, 0.125, 0.19) + accent * 0.1, vec3(0.075, 0.058, 0.09) + accent * 0.03, n / 2.0);
      haze += accent * 0.16 * smoothstep(0.1, 0.0, h - p.y) * (1.0 - n * 0.3) * lit;
      col = mix(col, haze, smoothstep(px, -px, p.y - h));
    }

    // The hill, flat where the laptop stands
    float slope = max(x - 0.055, 0.0);
    float hill = anchor - 0.42 * pow(slope, 0.92) + (ridge(p.x, 31.0, 7.0) * 0.1 + ridge(p.x, 77.0, 40.0) * 0.018) * smoothstep(0.0, 0.16, slope);
    float ground = fbm(p * vec2(16.0, 26.0));
    vec3 rock = vec3(0.045, 0.034, 0.042) + vec3(0.05, 0.035, 0.035) * ground;
    rock += accent * lit * (0.5 * exp(-x * 13.0) * exp(-(hill - p.y) * 16.0) * (0.4 + ground));
    col = mix(col, rock, smoothstep(px, -px, p.y - hill));

    // Laptop, facing us
    vec2 l = p - vec2(0.0, anchor);
    float lid = box(l - vec2(0.0, 0.02), vec2(0.026, 0.0165));
    float screen = box(l - vec2(0.0, 0.0205), vec2(0.0235, 0.014));
    float base = box(l - vec2(0.0, 0.0012), vec2(0.034, 0.0022));
    vec3 shell = vec3(0.03, 0.026, 0.034);
    col = mix(col, shell, smoothstep(px, -px, min(lid, base)));
    vec3 glow = mix(shell * 1.5, mix(accent, hot, exp(-x * 60.0)) * 1.05, lit);
    // A few lines of code on the screen
    vec2 g = vec2(l.x + 0.019, 0.031 - l.y);
    float row = floor(g.y / 0.0048);
    float line = step(0.3, fract(g.y / 0.0048)) * step(fract(g.y / 0.0048), 0.72)
      * step(0.004 * mod(row, 3.0), g.x) * step(g.x, 0.016 + 0.02 * hash(vec2(row, 2.0))) * step(0.0, row) * step(row, 3.5);
    glow = mix(glow, shell, line * 0.75);
    col = mix(col, glow, smoothstep(px, -px, screen));
  }

  // Dusk haze along the bottom of the screen. It stays as the hill sinks, then clears at the disc
  float side = smoothstep(0.15, 0.6, abs(uv.x) / aspect);
  float floor_ = smoothstep(0.5, 0.0, uv.y);
  col += accent * floor_ * floor_ * mix(0.15 + 0.5 * side, 0.62, smoothstep(0.05, 0.35, travel))
    * (1.0 - smoothstep(0.68, 0.96, travel)) * (0.4 + 0.6 * lit);

  col += (hash(gl_FragCoord.xy + fract(time)) - 0.5) * 0.016; // grain, hides banding
  gl_FragColor = vec4(col, 1.0);
}`;
