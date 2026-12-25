import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AVATAR_POSES, PROFILE } from '../data/portfolioData';

export type AvatarPoseKey = 'welcome' | 'crossed' | 'laptop' | 'thinking' | 'relaxed' | 'wave';

/** Tiny recessed corner bolt dots seen on molded studio panels */
export const PanelBolts: React.FC = () => (
  <>
    <span aria-hidden="true" className="panel-bolt absolute top-3.5 left-3.5" />
    <span aria-hidden="true" className="panel-bolt absolute top-3.5 right-3.5" />
    <span aria-hidden="true" className="panel-bolt absolute bottom-3.5 left-3.5" />
    <span aria-hidden="true" className="panel-bolt absolute bottom-3.5 right-3.5" />
  </>
);

interface RoomAvatarProps {
  pose: AvatarPoseKey;
  hoverPose?: AvatarPoseKey;
  size?: 'hero' | 'room';
  speech?: string;
  bubbleSide?: 'left' | 'right';
  className?: string;
  isDark?: boolean;
}

const poseAnimations: Record<
  AvatarPoseKey,
  { y?: number[]; rotate?: number[]; scaleY?: number[]; duration: number }
> = {
  // Subtle welcoming breath + gentle lean
  welcome: { y: [0, -5, 0], rotate: [0, 0.8, 0, -0.6, 0], duration: 4.8 },
  // Calm confident arms-crossed breathing stance
  crossed: { y: [0, -4, 0], rotate: [0, 0.6, 0, -0.5, 0], duration: 4.6 },
  // Focused typing rhythm
  laptop: { y: [0, -3, 0, -2, 0], rotate: [-0.7, 0.5, -0.7], duration: 3.4 },
  // Curious slow thoughtful sway
  thinking: { y: [0, -4, 0], rotate: [-1.4, 1.4, -1.4], duration: 5.2 },
  // Relaxed music-nod bounce with headphones
  relaxed: { y: [0, -4, 0, -3, 0], scaleY: [1, 0.992, 1, 0.994, 1], duration: 2.8 },
  // Lively friendly wave pivot anchored at sneakers
  wave: { rotate: [-2.2, 2.2, -1.6, 1.6, -2.2], y: [0, -3, 0], duration: 3.6 },
};

/**
 * Animated character pose component.
 * Displays Vinayak in a distinct pose per studio room with pose-specific motion
 * that pivots naturally from his sneakers on the wooden ledge.
 */
export const RoomAvatar: React.FC<RoomAvatarProps> = ({
  pose,
  hoverPose,
  size = 'room',
  speech,
  bubbleSide = 'right',
  className = '',
  isDark = false,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [failed, setFailed] = useState(false);
  const activePose = isHovered && hoverPose ? hoverPose : pose;
  const activeSrc = AVATAR_POSES[activePose];

  const imgClass =
    size === 'hero'
      ? 'w-[225px] sm:w-[270px] lg:w-[265px] xl:w-[295px] h-auto max-h-[460px] object-contain select-none pointer-events-none'
      : 'w-[138px] sm:w-[162px] lg:w-[172px] h-auto max-h-[260px] object-contain select-none pointer-events-none';

  const shadowClass =
    size === 'hero' ? 'w-44 sm:w-52 h-4 -mt-2' : 'w-28 h-3 -mt-1.5';

  const anim = poseAnimations[pose];

  return (
    <div
      className={`flex flex-col ${
        bubbleSide === 'left' ? 'sm:flex-row-reverse' : 'sm:flex-row'
      } items-center sm:items-end gap-3 sm:gap-4 ${className}`}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex flex-col items-center shrink-0 cursor-pointer"
      >
        <motion.div
          style={{ transformOrigin: 'bottom center' }}
          animate={
            prefersReducedMotion
              ? undefined
              : isHovered
              ? { y: -8, scale: 1.045, rotate: 1.4 }
              : {
                  y: anim.y,
                  rotate: anim.rotate,
                  scaleY: anim.scaleY,
                  scale: 1,
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : isHovered
              ? { type: 'spring', stiffness: 320, damping: 20 }
              : {
                  duration: anim.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          {!failed ? (
            <img
              src={activeSrc}
              onError={() => {
                setFailed(true);
              }}
              alt={`Vinayak Acharya — ${activePose} pose`}
              referrerPolicy="no-referrer"
              loading={size === 'hero' ? 'eager' : 'lazy'}
              decoding="async"
              className={`${imgClass} transition-[filter] duration-200`}
              style={{
                filter: isHovered
                  ? isDark
                    ? 'drop-shadow(0 16px 24px rgba(0,0,0,0.62)) drop-shadow(0 0 1px rgba(212,56,67,0.45))'
                    : 'drop-shadow(0 14px 20px rgba(34,24,20,0.28))'
                  : isDark
                  ? 'drop-shadow(0 10px 16px rgba(0,0,0,0.52))'
                  : 'drop-shadow(0 8px 14px rgba(34,24,20,0.2))',
              }}
            />
          ) : (
            <div
              className={`${
                size === 'hero' ? 'w-48 h-72 text-3xl' : 'w-24 h-36 text-lg'
              } tactile-card rounded-xl flex items-center justify-center font-display font-bold`}
              style={{ color: 'var(--accent)' }}
            >
              {PROFILE.initials}
            </div>
          )}
        </motion.div>

        {/* Grounded contact shadow breathing subtly beneath sneakers */}
        <motion.span
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : isHovered
              ? { scaleX: 1.12, opacity: 0.72 }
              : { scaleX: [1, 0.92, 1], opacity: [0.85, 0.65, 0.85] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : isHovered
              ? { duration: 0.22 }
              : { duration: anim.duration, repeat: Infinity, ease: 'easeInOut' }
          }
          className={`${shadowClass} rounded-full`}
          style={{
            background: 'var(--contact-shadow)',
            filter: 'blur(5px)',
          }}
        />
      </motion.div>

      {speech && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, x: bubbleSide === 'left' ? 12 : -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className={`studio-speech rounded-xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed font-medium relative ${
            size === 'hero'
              ? 'max-w-[260px] sm:max-w-[240px] sm:mb-6'
              : 'max-w-[235px] sm:mb-6'
          }`}
        >
          {/* Crisp Masterpiece Red side hairline accent inside speech note */}
          <span
            aria-hidden="true"
            className="block w-5 h-[2px] mb-1.5"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <p>{speech}</p>
        </motion.div>
      )}
    </div>
  );
};

interface StudioRoomProps {
  id: string;
  wallColor: string;
  floorType?: 'wainscot' | 'molding' | 'none';
  children: React.ReactNode;
  className?: string;
}

export const StudioRoom: React.FC<StudioRoomProps> = ({
  id,
  wallColor,
  floorType = 'molding',
  children,
  className = '',
}) => (
  <section
    id={id}
    className={`relative w-full overflow-x-clip room-wall-shadow ${className}`}
    style={{ backgroundColor: wallColor }}
  >
    <div className="relative z-10 w-full">{children}</div>
    {floorType === 'wainscot' && (
      <div aria-hidden="true" className="w-full h-[112px] sm:h-[132px] studio-wainscot" />
    )}
    {floorType === 'molding' && (
      <div aria-hidden="true" className="w-full studio-molding-bar" />
    )}
  </section>
);

interface RoomHeadingProps {
  kicker: string;
  primary: string;
  secondary?: string;
  rightSlot?: React.ReactNode;
}

export const RoomHeading: React.FC<RoomHeadingProps> = ({
  kicker,
  primary,
  secondary,
  rightSlot,
}) => (
  <div className="flex items-start justify-between gap-4 mb-8 sm:mb-10">
    <div>
      <div className="flex items-center gap-2.5 mb-2.5">
        <span
          aria-hidden="true"
          className="w-5 h-[2px] shrink-0"
          style={{ backgroundColor: 'var(--accent)' }}
        />
        <span
          className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em]"
          style={{ color: 'var(--ink-soft)' }}
        >
          {kicker}
        </span>
      </div>
      <h2
        className="font-display font-bold leading-none tracking-[-0.03em]"
        style={{
          fontSize: 'clamp(2.1rem, 4.1vw, 3.35rem)',
          color: 'var(--ink)',
        }}
      >
        {primary}
        {secondary && (
          <>
            {' '}
            <span style={{ color: 'var(--heading-muted)' }}>{secondary}</span>
          </>
        )}
      </h2>
    </div>
    {rightSlot && <div className="shrink-0 mt-1">{rightSlot}</div>}
  </div>
);
