import React, { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { TECH_RACKS, TechItem } from '../data/portfolioData';
import { PanelBolts, RoomHeading, StudioRoom } from './StudioBackdrop';

export const StackSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selected, setSelected] = useState<TechItem>(TECH_RACKS[0].items[0]);

  const backendRack = TECH_RACKS[0];
  const secondaryRacks = TECH_RACKS.slice(1);

  return (
    <StudioRoom id="stack" wallColor="var(--wall-rack)" floorType="molding">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-24">
        <RoomHeading
          kicker="02 · THE ARSENAL"
          primary="Tools I"
          secondary="reach for."
        />

        {/* Asymmetric Gallery Rack Layout (distinct from the 3-equal-column video layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6 items-stretch">
          {/* Primary Wide Backend Rack */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 tactile-card-ribbed rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px]"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <PanelBolts />

            <div>
              <div
                className="flex items-center justify-between pb-4 mb-5 border-b"
                style={{ borderColor: 'var(--border-card)' }}
              >
                <span className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <span
                    className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em]"
                    style={{ color: 'var(--ink-soft)' }}
                  >
                    {backendRack.title}
                  </span>
                </span>
                <span
                  className="font-mono-tech text-[10px]"
                  style={{ color: 'var(--accent)' }}
                >
                  01
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {backendRack.items.map((item) => {
                  const isActive = selected.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelected(item)}
                      className={`px-4 py-3 rounded-xl text-sm font-semibold text-left cursor-pointer ${
                        isActive ? 'tactile-key tactile-key-active' : 'tactile-key'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <p
              className="mt-6 text-xs leading-relaxed"
              style={{ color: 'var(--ink-soft)' }}
            >
              Tap any module keycap to read how it fits into my workflow.
            </p>
          </motion.div>

          {/* Right Stacked Pair: Programming & Data + Tools & Systems */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {secondaryRacks.map((rack, idx) => (
              <motion.div
                key={rack.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: (idx + 1) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="tactile-card-ribbed rounded-2xl p-6 flex-1"
              >
                <PanelBolts />
                <div
                  className="flex items-center justify-between pb-3.5 mb-4 border-b"
                  style={{ borderColor: 'var(--border-card)' }}
                >
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <span
                      className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em]"
                      style={{ color: 'var(--ink-soft)' }}
                    >
                      {rack.title}
                    </span>
                  </span>
                  <span
                    className="font-mono-tech text-[10px]"
                    style={{ color: 'var(--accent)' }}
                  >
                    0{idx + 2}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {rack.items.map((item) => {
                    const isActive = selected.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelected(item)}
                        className={`px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold cursor-pointer min-h-[40px] ${
                          isActive ? 'tactile-key tactile-key-active' : 'tactile-key'
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Selected Module Readout Console */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="tactile-card rounded-xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-1"
              style={{ backgroundColor: 'var(--accent)' }}
            />
            <div className="flex flex-wrap items-center gap-2 pl-2">
              <span
                className="font-display font-semibold text-base"
                style={{ color: 'var(--ink)' }}
              >
                {selected.name}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--ink-soft)' }}>
                ·
              </span>
              <span
                className="font-mono-tech text-xs font-medium"
                style={{ color: 'var(--accent)' }}
              >
                {selected.role}
              </span>
            </div>
            <p
              className="text-xs sm:text-sm sm:text-right max-w-xl pl-2 sm:pl-0"
              style={{ color: 'var(--ink-muted)' }}
            >
              {selected.detail}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </StudioRoom>
  );
};
