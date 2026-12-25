import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Award,
  ExternalLink,
  FileText,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CERTIFICATES,
  CertificateItem,
  PROFILE,
} from '../data/portfolioData';
import { PanelBolts, RoomAvatar, RoomHeading, StudioRoom } from './StudioBackdrop';

interface CertificatesSectionProps {
  isDark: boolean;
  fullPage?: boolean;
  onOpenFullTrophyWall?: () => void;
}

export const EmptyRoomSection: React.FC<CertificatesSectionProps> = ({
  isDark,
  fullPage = false,
  onOpenFullTrophyWall,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!lightboxCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxCert]);

  return (
    <StudioRoom
      id="certificates"
      wallColor="var(--wall-trophy)"
      floorType={fullPage ? 'none' : 'molding'}
      className={fullPage ? 'min-h-[100svh] flex flex-col justify-between' : ''}
    >
      <div
        className={`max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 ${
          fullPage ? 'pt-28 pb-16 flex-1 w-full' : 'py-20 sm:py-24'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="flex-1">
            <RoomHeading
              kicker="04 · VERIFIED PROOF"
              primary="Earned, verified,"
              secondary="open to inspect."
              rightSlot={
                !fullPage && onOpenFullTrophyWall ? (
                  <button
                    type="button"
                    onClick={onOpenFullTrophyWall}
                    className="tactile-btn rounded-full px-4 py-2 font-mono-tech text-[11px] uppercase tracking-[0.08em] cursor-pointer whitespace-nowrap"
                  >
                    Expand Wall
                  </button>
                ) : undefined
              }
            />
          </div>

          <div className="shrink-0">
            <RoomAvatar
              pose="relaxed"
              size="room"
              isDark={isDark}
              speech={PROFILE.trophyNote}
              bubbleSide="left"
            />
          </div>
        </div>

        {/* Real Verified Certificate Gallery Frames */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATES.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="tactile-card-ribbed rounded-2xl p-5 flex flex-col justify-between overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[3px]"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <PanelBolts />

              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5 pt-1">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>{cert.issuer}</span>
                  </span>
                  <span
                    className="font-mono-tech text-[10px]"
                    style={{ color: 'var(--ink-soft)' }}
                  >
                    {cert.date}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  aria-label={`Inspect ${cert.title} certificate`}
                  className="w-full tactile-well rounded-xl p-2 mb-4 block group cursor-pointer relative overflow-hidden"
                >
                  <img
                    src={cert.previewImage}
                    alt={`${cert.title} — ${cert.issuer} Coursera Certificate`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover rounded-lg transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className="absolute bottom-3 right-3 tactile-card rounded-full p-2 opacity-90 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'var(--accent)' }}
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </button>

                <h3
                  className="font-display font-bold text-base sm:text-[17px] leading-snug mb-2"
                  style={{ color: 'var(--ink)' }}
                >
                  {cert.title}
                </h3>
                <p
                  className="text-xs leading-relaxed mb-4"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {cert.summary}
                </p>
              </div>

              <div
                className="pt-3.5 border-t flex items-center justify-between gap-2"
                style={{ borderColor: 'var(--border-card)' }}
              >
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn-accent rounded-lg px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn rounded-lg px-3 py-2 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5" style={{ color: 'var(--ink-soft)' }} />
                  <span>{cert.fileType}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {fullPage && (
        <div
          aria-hidden="true"
          className="w-full h-[108px] sm:h-[126px] studio-wainscot"
        />
      )}

      {/* Fullscreen Certificate Lightbox Modal */}
      <AnimatePresence>
        {lightboxCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            style={{ backgroundColor: 'rgba(18, 15, 14, 0.86)' }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxCert.title}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.95, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="tactile-card rounded-2xl max-w-4xl w-full p-4 sm:p-6 overflow-hidden relative"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[3px]"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <p
                    className="font-mono-tech text-[11px] uppercase tracking-[0.12em]"
                    style={{ color: 'var(--accent)' }}
                  >
                    {lightboxCert.issuer} · {lightboxCert.platform} · {lightboxCert.date}
                  </p>
                  <h3
                    className="font-display font-bold text-lg sm:text-xl mt-0.5"
                    style={{ color: 'var(--ink)' }}
                  >
                    {lightboxCert.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate preview"
                  className="tactile-btn w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="tactile-well rounded-xl p-2 mb-4">
                <img
                  src={lightboxCert.previewImage}
                  alt={lightboxCert.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[65vh] object-contain rounded-lg mx-auto"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <span
                  className="font-mono-tech"
                  style={{ color: 'var(--ink-soft)' }}
                >
                  Credential ID: {lightboxCert.verifyCode} · Signed by {lightboxCert.signatory}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={lightboxCert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn rounded-lg px-3.5 py-2 font-medium inline-flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open Original {lightboxCert.fileType}</span>
                  </a>
                  <a
                    href={lightboxCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn-accent rounded-lg px-4 py-2 font-semibold inline-flex items-center gap-1.5"
                  >
                    <span>Verify on Coursera</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </StudioRoom>
  );
};
