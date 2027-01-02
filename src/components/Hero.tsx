import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { PROFILE } from "@/constants/profile.constants";
import { HERO_HEADLINES } from "@/constants/hero.constants";
import { HeroCodeCard } from "@/components/HeroCodeCard";
import { HeroStickers } from "@/components/HeroStickers";
import { HeroTerminal } from "@/components/HeroTerminal";
import { Slashes } from "@/components/Slashes";
import type { ThemeId } from "@/constants/themes.constants";
import { useAppearance } from "@/hooks/use-theme";
import { scrollToSection } from "@/lib/utils";

/** What sits beside the headline in each theme (Beacon fills the page behind it instead, and Ink has its own page) */
const HERO_CARDS: Record<ThemeId, ComponentType | null> = { glass: HeroCodeCard, cyber: HeroTerminal, brutal: HeroStickers, beacon: null, ink: null };

export const Hero = () => {
  const { theme } = useAppearance();
  const HeroCard = HERO_CARDS[theme];

  return (
    <div className="px-4 sm:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 relative">
      <div className="grid grid-cols-12 gap-6 items-center">
        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="col-span-12 lg:col-span-7 space-y-8"
        >
          <div className="status-tag">
            <span className="status-dot" />
            <Slashes /> {theme === "beacon" ? `${PROFILE.role} in ${PROFILE.location}` : `${PROFILE.role} / Web & Mobile`}
          </div>

          <h1 className="text-[3.25rem] sm:text-[5rem] lg:text-[7.5rem] leading-[0.95] lg:leading-[0.88] tracking-[-0.06em] font-light">
            {HERO_HEADLINES[theme].map((line, i) => (
              <span key={i} className="block">
                {line.map((part) =>
                  part.highlight ? (
                    <span key={part.text} className="italic font-medium text-lime-gradient">{part.text}</span>
                  ) : (
                    part.text
                  )
                )}
              </span>
            ))}
          </h1>

          <p className="text-lg lg:text-xl text-white/65 max-w-xl leading-relaxed">
            Full-stack developer shipping production web portals and
            cross-platform mobile apps. Currently building an enterprise
            Hospital Information System, with 3+ React Native apps live on
            iOS & Android.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => scrollToSection("projects")}
              className="neon-button inline-flex items-center gap-2"
            >
              View Projects <ArrowUpRight className="w-4 h-4" aria-hidden />
            </button>
            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                download
                className="ghost-button inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" aria-hidden /> Download CV
              </a>
            )}
          </div>
        </motion.div>

        {theme === "beacon" && (
          <span className="scroll-cue" aria-hidden>Scroll <ChevronDown className="w-4 h-4" /></span>
        )}

        {/* Right — changes with the theme */}
        {HeroCard && (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="col-span-12 lg:col-span-5 relative"
          >
            <HeroCard />
          </motion.div>
        )}
      </div>
    </div>
  );
};
