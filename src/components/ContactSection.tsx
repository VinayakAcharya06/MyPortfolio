import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Linkedin, Github, ArrowUpRight, Copy, Check } from 'lucide-react';
import { CONTACT_LINKS, PROFILE } from '../data/portfolioData';
import { PanelBolts, RoomAvatar, RoomHeading, StudioRoom } from './StudioBackdrop';

interface ContactSectionProps {
  isDark: boolean;
}

const icons = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
} as const;

export const ContactSection: React.FC<ContactSectionProps> = ({ isDark }) => {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <StudioRoom id="contact" wallColor="var(--wall-desk)" floorType="none">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 pt-20 sm:pt-24">
        <RoomHeading
          kicker="05 · DIRECT LINE"
          primary="Need a backend,"
          secondary="site, or automation?"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 mb-10 lg:mb-14"
          >
            <div className="tactile-card rounded-2xl p-6 sm:p-8 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[3px]"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <PanelBolts />

              <p
                className="text-sm sm:text-[15px] leading-relaxed mb-6 max-w-xl"
                style={{ color: 'var(--ink-muted)' }}
              >
                Skip the contact form. Pick the channel that works best for you and send a
                direct note about backend systems, business websites, or AI automations.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CONTACT_LINKS.map((item) => {
                  const Icon = icons[item.id];
                  const isEmail = item.id === 'email';

                  return (
                    <div
                      key={item.id}
                      className={`tactile-btn rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 ${
                        isEmail ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-3 min-w-0 flex-1"
                      >
                        <span
                          className="tactile-well w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                          style={{ color: 'var(--accent)' }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="min-w-0">
                          <span
                            className="block font-mono-tech text-[10px] uppercase tracking-[0.1em]"
                            style={{ color: 'var(--ink-soft)' }}
                          >
                            {item.label}
                          </span>
                          <span
                            className="block text-xs sm:text-sm font-semibold truncate"
                            style={{ color: 'var(--ink)' }}
                          >
                            {item.value}
                          </span>
                        </span>
                      </a>

                      <div className="flex items-center gap-2 shrink-0">
                        {isEmail && (
                          <button
                            type="button"
                            onClick={handleCopy}
                            aria-label="Copy email address"
                            className="tactile-well rounded-lg px-2.5 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.06em] inline-flex items-center gap-1 cursor-pointer"
                            style={{ color: copied ? 'var(--accent)' : 'var(--ink-muted)' }}
                          >
                            {copied ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        )}
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          aria-label={`Open ${item.label}`}
                          className="p-1"
                          style={{ color: 'var(--ink-soft)' }}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Vinayak in Animated Friendly Waving Pose */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start items-end relative z-20 -mb-[20px]">
            <RoomAvatar
              pose="welcome"
              hoverPose="wave"
              size="room"
              isDark={isDark}
              speech={PROFILE.deskNote}
              bubbleSide="right"
            />
          </div>
        </div>
      </div>

      <div className="w-full studio-wainscot py-12 px-5 flex items-center justify-center relative z-10">
        <div
          className="tactile-card rounded-full px-5 py-2 font-mono-tech text-[11px] tracking-[0.04em] text-center"
          style={{ color: 'var(--ink-muted)' }}
        >
          Built by <span style={{ color: 'var(--ink)' }}>{PROFILE.fullName}</span> ·{' '}
          {PROFILE.location} · {new Date().getFullYear()}
        </div>
      </div>
    </StudioRoom>
  );
};
