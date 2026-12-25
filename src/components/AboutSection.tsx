import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, GraduationCap, Server, Workflow, ShieldCheck } from 'lucide-react';
import {
  ABOUT_TAGS,
  KNOWLEDGE_FOUNDATIONS,
  PROFILE,
} from '../data/portfolioData';
import { PanelBolts, RoomAvatar, RoomHeading, StudioRoom } from './StudioBackdrop';

interface AboutSectionProps {
  isDark: boolean;
}

const tagIcons = [GraduationCap, MapPin, Server, Workflow, ShieldCheck];

export const AboutSection: React.FC<AboutSectionProps> = ({ isDark }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <StudioRoom id="about" wallColor="var(--wall-study)" floorType="none">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-24">
        <RoomHeading
          kicker="01 · THE FOUNDATION"
          primary="Less hype,"
          secondary="working systems."
        />

        {/* Flipped composition vs reference video: Laptop pose Vinayak on LEFT, Plaque on RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-4 order-2 lg:order-1 flex justify-center lg:justify-start items-end relative z-20 -mb-[22px]">
            <RoomAvatar
              pose="laptop"
              size="room"
              isDark={isDark}
              speech={PROFILE.studyNote}
              bubbleSide="right"
            />
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 order-1 lg:order-2 mb-6 lg:mb-14"
          >
            <div className="tactile-card rounded-2xl p-6 sm:p-8 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[3px]"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <PanelBolts />

              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div
                  className="tactile-well w-16 h-16 rounded-full flex items-center justify-center shrink-0 font-display font-bold text-lg"
                  style={{ color: 'var(--accent)' }}
                >
                  {PROFILE.initials}
                </div>

                <div className="flex-1 w-full">
                  <div className="tactile-well rounded-xl p-5 mb-5">
                    <p
                      className="text-sm sm:text-[15px] leading-relaxed mb-3"
                      style={{ color: 'var(--ink)' }}
                    >
                      Computer Science student at{' '}
                      <span className="font-semibold">{PROFILE.university}</span> in{' '}
                      {PROFILE.location}. Focused on backend development with Python and
                      FastAPI, AI automation using n8n, and exploring cybersecurity.
                    </p>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Core foundations: {KNOWLEDGE_FOUNDATIONS.join(' · ')}.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ABOUT_TAGS.map((tag, i) => {
                      const Icon = tagIcons[i % tagIcons.length];
                      return (
                        <div
                          key={tag}
                          className="tactile-well rounded-lg px-3.5 py-2.5 flex items-center gap-2.5 text-xs sm:text-[13px] font-medium"
                          style={{ color: 'var(--ink-muted)' }}
                        >
                          <Icon
                            className="w-3.5 h-3.5 shrink-0"
                            style={{ color: 'var(--accent)' }}
                          />
                          <span>{tag}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="w-full h-[96px] sm:h-[118px] studio-wainscot relative z-10"
      />
    </StudioRoom>
  );
};
