import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Workflow,
  Globe,
  Coffee,
  ZoomIn,
  X,
  ArrowRight,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';
import { PanelBolts, RoomAvatar, RoomHeading, StudioRoom } from './StudioBackdrop';

interface ProjectsSectionProps {
  isDark: boolean;
}

const projectIcon = (id: string) => {
  if (id === 'rag-pipeline-chatbot') return Workflow;
  if (id === 'aj-solar') return Globe;
  return Coffee;
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ isDark }) => {
  const prefersReducedMotion = useReducedMotion();
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!lightboxProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxProject]);

  const featured = PROJECTS[0];
  const secondary = PROJECTS.slice(1);

  return (
    <StudioRoom id="projects" wallColor="var(--wall-control)" floorType="molding">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="flex-1">
            <RoomHeading
              kicker="03 · SHIPPED WORK"
              primary="Built to solve"
              secondary="real friction."
            />
          </div>
          <div className="shrink-0">
            <RoomAvatar
              pose="thinking"
              size="room"
              isDark={isDark}
              speech={PROFILE.projectsNote}
              bubbleSide="left"
            />
          </div>
        </div>

        {/* Featured Project Console — n8n RAG-Pipeline & ChatBot */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="tactile-card-ribbed rounded-2xl p-6 sm:p-8 mb-6 overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[3px]"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <PanelBolts />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            {/* Left: Workflow Screenshot Preview */}
            <div className="lg:col-span-6">
              {featured.previewImage && (
                <button
                  type="button"
                  onClick={() => setLightboxProject(featured)}
                  aria-label={`Inspect ${featured.title} workflow screenshot`}
                  className="w-full tactile-well rounded-xl p-2 group cursor-pointer block relative overflow-hidden"
                >
                  <img
                    src={featured.previewImage}
                    alt={featured.previewAlt ?? featured.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full aspect-[16/9] object-cover rounded-lg transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span
                    className="absolute bottom-3.5 right-3.5 tactile-card rounded-full px-3 py-1.5 text-[11px] font-mono-tech inline-flex items-center gap-1.5"
                    style={{ color: 'var(--accent)' }}
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Inspect Canvas</span>
                  </span>
                </button>
              )}
            </div>

            {/* Right: Project Details & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Workflow className="w-3.5 h-3.5" />
                    <span>{featured.category}</span>
                  </span>
                  <span
                    className="font-mono-tech text-[11px]"
                    style={{ color: 'var(--ink-soft)' }}
                  >
                    #{featured.index}
                  </span>
                </div>

                <h3
                  className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] leading-tight mb-2"
                  style={{ color: 'var(--ink)' }}
                >
                  {featured.title}
                </h3>
                <p
                  className="text-sm sm:text-[15px] font-semibold mb-3"
                  style={{ color: 'var(--accent)' }}
                >
                  {featured.hook}
                </p>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  {featured.description}
                </p>

                {/* Inline Workflow Flow Line (clean unboxed typographic sequence) */}
                {featured.workflowSteps && (
                  <div
                    className="tactile-well rounded-xl px-4 py-3 mb-5 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono-tech text-[11px]"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {featured.workflowSteps.map((step, idx) => (
                      <React.Fragment key={step}>
                        <span className="whitespace-nowrap">{step}</span>
                        {idx < featured.workflowSteps!.length - 1 && (
                          <ArrowRight
                            className="w-3 h-3 shrink-0"
                            style={{ color: 'var(--accent)' }}
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}

                <p
                  className="font-mono-tech text-[11px] mb-6"
                  style={{ color: 'var(--ink-soft)' }}
                >
                  {featured.tags.join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn-accent rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <Github className="w-4 h-4" />
                  <span>{featured.repoLabel}</span>
                </a>
                {featured.previewImage && (
                  <button
                    type="button"
                    onClick={() => setLightboxProject(featured)}
                    className="tactile-btn rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <ZoomIn className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    <span>View Diagram</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.article>

        {/* Secondary Real Projects Row: AJ Solar (Live Web) & JobApp (Java Backend) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondary.map((project, idx) => {
            const Icon = projectIcon(project.id);
            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="tactile-card-ribbed rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px]"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
                <PanelBolts />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 pt-1">
                    <span
                      className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] font-medium"
                      style={{ color: 'var(--accent)' }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{project.category}</span>
                    </span>
                    <span
                      className="font-mono-tech text-[11px]"
                      style={{ color: 'var(--ink-soft)' }}
                    >
                      #{project.index}
                    </span>
                  </div>

                  <h3
                    className="font-display font-bold text-2xl tracking-[-0.02em] mb-2"
                    style={{ color: 'var(--ink)' }}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-sm font-semibold mb-3"
                    style={{ color: 'var(--accent)' }}
                  >
                    {project.hook}
                  </p>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {project.description}
                  </p>
                  <p
                    className="font-mono-tech text-[11px] mb-6"
                    style={{ color: 'var(--ink-soft)' }}
                  >
                    {project.tags.join(' · ')}
                  </p>
                </div>

                <div
                  className="pt-4 border-t flex flex-wrap items-center gap-3"
                  style={{ borderColor: 'var(--border-card)' }}
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tactile-btn-accent rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      project.liveUrl ? 'tactile-btn' : 'tactile-btn-accent'
                    } rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap`}
                  >
                    <Github className="w-4 h-4" />
                    <span>{project.repoLabel}</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen n8n Workflow Diagram Lightbox */}
      <AnimatePresence>
        {lightboxProject && lightboxProject.previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            style={{ backgroundColor: 'rgba(18, 15, 14, 0.86)' }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxProject.title}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.94, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.95, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="tactile-card rounded-2xl max-w-5xl w-full p-4 sm:p-6 overflow-hidden relative"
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
                    {lightboxProject.category}
                  </p>
                  <h3
                    className="font-display font-bold text-lg sm:text-xl mt-0.5"
                    style={{ color: 'var(--ink)' }}
                  >
                    {lightboxProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxProject(null)}
                  aria-label="Close diagram preview"
                  className="tactile-btn w-9 h-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="tactile-well rounded-xl p-2 mb-4">
                <img
                  src={lightboxProject.previewImage}
                  alt={lightboxProject.previewAlt ?? lightboxProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[68vh] object-contain rounded-lg mx-auto"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <span style={{ color: 'var(--ink-muted)' }}>
                  {lightboxProject.hook}
                </span>
                <a
                  href={lightboxProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn-accent rounded-lg px-4 py-2 font-semibold inline-flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{lightboxProject.repoLabel}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </StudioRoom>
  );
};
