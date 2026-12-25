import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { PanelBolts, RoomAvatar, StudioRoom } from './StudioBackdrop';

interface HeroSectionProps {
  isDark: boolean;
  onNavigate: (id: 'projects' | 'contact') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isDark, onNavigate }) => {
  const prefersReducedMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % PROFILE.nowBuildingItems.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused]);

  const activeBuildTitle = PROFILE.nowBuildingItems[slideIndex];

  return (
    <StudioRoom
      id="home"
      wallColor="var(--wall-hall)"
      floorType="none"
      className="min-h-[100svh] flex flex-col justify-between"
    >
      {/* Main Entrance Hall */}
      <div className="flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-28 sm:pt-32 flex items-end">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
          {/* LEFT: Molded Dirty-White Plaque with Masterpiece Red Top Index Bar */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:mb-14 mb-4"
          >
            <div className="tactile-card rounded-2xl p-6 sm:p-8 lg:p-9 overflow-hidden">
              {/* Signature Masterpiece Red Gallery Top Strip */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[4px]"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <PanelBolts />

              {/* Small Kicker Row */}
              <div className="flex items-center justify-between gap-2 mb-5 pt-1">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="status-dot-live w-1.5 h-1.5 rounded-full shrink-0"
                  />
                  <span
                    className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em]"
                    style={{ color: 'var(--ink-soft)' }}
                  >
                    {PROFILE.studioLabel}
                  </span>
                </div>
                <span
                  className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.12em] hidden sm:inline"
                  style={{ color: 'var(--accent)' }}
                >
                  Edition 01
                </span>
              </div>

              {/* Recessed Name Well */}
              <div className="tactile-well rounded-xl px-5 py-5 sm:px-7 sm:py-6 mb-5">
                <h1
                  className="font-display font-bold leading-[1.03] tracking-[-0.03em] mb-2.5"
                  style={{
                    fontSize: 'clamp(2.45rem, 4.9vw, 4.1rem)',
                    textWrap: 'balance',
                  }}
                >
                  <span style={{ color: 'var(--accent)' }}>{PROFILE.firstName}</span>{' '}
                  <span style={{ color: 'var(--ink)' }}>{PROFILE.lastName}</span>
                </h1>
                <p
                  className="text-sm sm:text-[15px] font-medium leading-relaxed"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {PROFILE.subtitle}
                </p>
                <p
                  className="text-xs sm:text-sm mt-1"
                  style={{ color: 'var(--ink-soft)' }}
                >
                  {PROFILE.location}
                </p>
              </div>

              {/* NOW BUILDING Bar */}
              <div
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-5 mb-5 border-b"
                style={{ borderColor: 'var(--border-card)' }}
              >
                <span
                  className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] shrink-0 whitespace-nowrap"
                  style={{ color: 'var(--ink-soft)' }}
                >
                  {PROFILE.nowBuildingLabel}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % PROFILE.nowBuildingItems.length)
                  }
                  onMouseEnter={() => setPaused(true)}
                  onMouseLeave={() => setPaused(false)}
                  aria-label={`Currently building: ${activeBuildTitle}. Click to show next.`}
                  title="Click to cycle"
                  className="tactile-well rounded-lg px-3.5 py-2 inline-flex items-center justify-between sm:justify-end gap-3 min-w-[210px] cursor-pointer overflow-hidden"
                >
                  <span className="relative flex items-center justify-start sm:justify-end h-5 min-w-[138px] overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={activeBuildTitle}
                        initial={prefersReducedMotion ? false : { y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { y: -14, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="text-xs sm:text-[13px] font-semibold whitespace-nowrap block"
                        style={{ color: 'var(--accent)' }}
                      >
                        {activeBuildTitle}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="flex items-center gap-1 shrink-0" aria-hidden="true">
                    {PROFILE.nowBuildingItems.map((item, idx) => (
                      <span
                        key={item}
                        className="h-1.5 rounded-full transition-all duration-200"
                        style={{
                          width: idx === slideIndex ? '12px' : '5px',
                          backgroundColor:
                            idx === slideIndex ? 'var(--accent)' : 'var(--border-dashed)',
                        }}
                      />
                    ))}
                  </span>
                </button>
              </div>

              {/* Primary Masterpiece Red + Secondary Dirty White Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="tactile-btn-accent rounded-xl py-3 px-5 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer min-h-[46px]"
                >
                  <span>See What I Built</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="tactile-btn rounded-xl py-3 px-5 text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer min-h-[46px]"
                >
                  <Mail className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  <span>Start a Conversation</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Original OK-sign Avatar standing grounded on Mahogany Wainscoting */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end items-end relative z-20 -mb-[26px]">
            <RoomAvatar
              pose="crossed"
              hoverPose="wave"
              size="hero"
              isDark={isDark}
              speech={PROFILE.speechBubble}
              bubbleSide="right"
            />
          </div>
        </div>
      </div>

      {/* Physical Mahogany Wainscoting Dado Wall Band */}
      <div
        aria-hidden="true"
        className="w-full h-[116px] sm:h-[144px] studio-wainscot relative z-10"
      />
    </StudioRoom>
  );
};
