import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, ArrowLeft } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SectionId } from '../data/portfolioData';

interface NavbarProps {
  activeSection: SectionId;
  isDark: boolean;
  isTrophyView: boolean;
  onToggleTheme: () => void;
  onSelectSection: (id: SectionId) => void;
  onBackFromTrophy: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isDark,
  isTrophyView,
  onToggleTheme,
  onSelectSection,
  onBackFromTrophy,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id: SectionId) => {
    setMobileOpen(false);
    onSelectSection(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary studio navigation"
        className="pointer-events-auto tactile-nav-tray mx-auto max-w-5xl rounded-2xl px-3 sm:px-4 py-2 relative"
      >
        <div className="flex items-center justify-between gap-3">
          {/* VA Brand Mark */}
          <button
            type="button"
            onClick={() => handleClick('home')}
            aria-label={`${PROFILE.fullName} — Home`}
            className="tactile-btn font-display font-bold text-sm tracking-tight w-9 h-9 rounded-xl flex items-center justify-center shrink-0 cursor-pointer"
            style={{ color: 'var(--ink)' }}
          >
            {PROFILE.initials}
          </button>

          {/* Dedicated Trophy Wall ← BACK mode (matches reference recording 00:29) */}
          {isTrophyView ? (
            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={onBackFromTrophy}
                className="tactile-btn inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono-tech font-medium uppercase tracking-[0.08em] cursor-pointer min-h-[36px]"
              >
                <ArrowLeft className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to day mode' : 'Switch to night mode'}
                className="tactile-btn w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
              >
                {isDark ? (
                  <Sun className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                ) : (
                  <Moon className="w-4 h-4" style={{ color: 'var(--ink-muted)' }} />
                )}
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Monospace Links with tiny teal active dot (exact reference detail) */}
              <ul className="hidden md:flex items-center gap-1 lg:gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleClick(item.id)}
                        className="relative px-2.5 lg:px-3 py-1.5 rounded-lg font-mono-tech text-[11px] font-medium tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                        style={{
                          backgroundColor: isActive ? 'var(--surface-well)' : 'transparent',
                          color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                          border: isActive
                            ? '1px solid var(--border-inner)'
                            : '1px solid transparent',
                        }}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="inline-block w-1.5 h-1.5 rounded-full ml-1.5 align-middle -translate-y-px"
                            style={{ backgroundColor: 'var(--accent)' }}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Right Controls: Physical Day/Night Toggle Switch + Mobile Menu */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={isDark ? 'Switch to day mode' : 'Switch to night mode'}
                  title={isDark ? 'Switch to day mode' : 'Switch to night mode'}
                  className="tactile-btn h-9 px-2.5 rounded-full inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Sun
                    className="w-3.5 h-3.5"
                    style={{ color: isDark ? 'var(--ink-soft)' : 'var(--accent)' }}
                  />
                  <span
                    className="w-7 h-4 rounded-full relative inline-flex items-center p-0.5 transition-colors"
                    style={{
                      backgroundColor: 'var(--surface-well)',
                      border: '1px solid var(--border-inner)',
                    }}
                  >
                    <motion.span
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: 'var(--accent)',
                        marginLeft: isDark ? 'auto' : '0',
                      }}
                    />
                  </span>
                  <Moon
                    className="w-3.5 h-3.5"
                    style={{ color: isDark ? 'var(--accent)' : 'var(--ink-soft)' }}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-expanded={mobileOpen}
                  aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className="md:hidden tactile-btn w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer"
                >
                  {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && !isTrophyView && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden"
            >
              <ul
                className="pt-3 mt-2.5 grid grid-cols-2 gap-1.5 border-t"
                style={{ borderColor: 'var(--border-card)' }}
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleClick(item.id)}
                        className="w-full min-h-[42px] px-3 rounded-xl font-mono-tech text-[11px] font-medium tracking-[0.08em] cursor-pointer flex items-center justify-center gap-1.5"
                        style={{
                          backgroundColor: isActive ? 'var(--surface-well)' : 'transparent',
                          color: isActive ? 'var(--ink)' : 'var(--ink-muted)',
                          border: isActive
                            ? '1px solid var(--border-inner)'
                            : '1px solid transparent',
                        }}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: 'var(--accent)' }}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};
