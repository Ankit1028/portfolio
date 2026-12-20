/**
 * Neobrutalism hero card: Ankit's stack as stickers to drag around.
 * Stickers also move with the arrow keys once focused.
 */
import { useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { animate, motion, useMotionValue } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { HERO_STICKERS } from "@/constants/hero.constants";
import { EXPERIENCES, YEARS_OF_EXPERIENCE } from "@/constants/experience.constants";

const KEY_STEP = 20;

const FILLS = {
  accent: "rgb(var(--c-accent))",
  white: "rgb(var(--c-paper))",
  pink: "rgb(255 186 217)",
  yellow: "rgb(255 221 87)",
  green: "rgb(158 235 171)",
} as const;

interface StickerProps {
  sticker: (typeof HERO_STICKERS)[number];
  board: RefObject<HTMLDivElement>;
  z: number;
  onGrab: () => void;
}

const Sticker = ({ sticker, board, z, onGrab }: StickerProps) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const onKeyDown = (e: KeyboardEvent) => {
    const dx = e.key === "ArrowLeft" ? -KEY_STEP : e.key === "ArrowRight" ? KEY_STEP : 0;
    const dy = e.key === "ArrowUp" ? -KEY_STEP : e.key === "ArrowDown" ? KEY_STEP : 0;
    const el = ref.current;
    const area = board.current;
    if ((!dx && !dy) || !el || !area) return;
    e.preventDefault();
    onGrab();
    // Layout offsets ignore the current drag position, so fast repeats can't overshoot
    const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
    x.set(clamp(x.get() + dx, -el.offsetLeft, area.clientWidth - el.offsetLeft - el.offsetWidth));
    y.set(clamp(y.get() + dy, -el.offsetTop, area.clientHeight - el.offsetTop - el.offsetHeight));
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      drag
      dragConstraints={board}
      dragElastic={0.08}
      dragMomentum={false}
      whileDrag={{ scale: 1.08 }}
      onPointerDown={onGrab}
      onKeyDown={onKeyDown}
      aria-label={`${sticker.text} sticker. Use the arrow keys to move it.`}
      className="absolute px-3 sm:px-4 py-2 border-[3px] border-white font-display text-sm sm:text-lg leading-tight select-none cursor-grab active:cursor-grabbing"
      style={{
        x,
        y,
        rotate: sticker.tilt,
        zIndex: z,
        top: `${sticker.y}%`,
        [sticker.side]: `${sticker.x}%`,
        background: FILLS[sticker.fill],
        color: sticker.fill === "accent" ? "rgb(var(--c-on-accent))" : undefined,
        boxShadow: "4px 4px 0 rgb(var(--c-ink))",
      }}
    >
      {sticker.text}
    </motion.button>
  );
};

export const HeroStickers = () => {
  const board = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState<number[]>(() => HERO_STICKERS.map((_, i) => i));
  const [round, setRound] = useState(0);
  const current = EXPERIENCES[0];

  const bringToFront = (i: number) =>
    setOrder((prev) => (prev[prev.length - 1] === i ? prev : [...prev.filter((n) => n !== i), i]));

  const reset = () => {
    setOrder(HERO_STICKERS.map((_, i) => i));
    setRound((r) => r + 1); // remount stickers in their starting spots
    if (board.current) animate(board.current, { opacity: [0.4, 1] }, { duration: 0.25 });
  };

  return (
    <div role="group" aria-label="Sticker board of my tech stack" className="hero-board glass-card-lg">
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b-[3px] border-white bg-black">
        <p className="font-display text-base">My stack. Drag it around.</p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 min-h-9 px-2 text-sm font-semibold hover:underline underline-offset-4"
        >
          <RotateCcw className="w-4 h-4" aria-hidden /> Reset
        </button>
      </div>

      <div ref={board} className="relative h-[380px] overflow-hidden">
        {HERO_STICKERS.map((s, i) => (
          <Sticker
            key={`${round}-${s.text}`}
            sticker={s}
            board={board}
            z={order.indexOf(i) + 1}
            onGrab={() => bringToFront(i)}
          />
        ))}
      </div>

      <p className="px-4 py-3 border-t-[3px] border-white bg-black text-sm font-medium">
        {YEARS_OF_EXPERIENCE}+ years in. Now {current.role} at {current.company}.
      </p>
    </div>
  );
};
