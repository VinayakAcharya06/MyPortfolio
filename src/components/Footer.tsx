import React from 'react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => (
  <footer
    className="w-full border-t py-5 px-5 text-center"
    style={{
      backgroundColor: 'var(--wood-trim)',
      borderColor: 'var(--wood-seam)',
      color: 'rgba(255,255,255,0.78)',
    }}
  >
    <p className="font-mono-tech text-[11px] tracking-[0.06em]">
      © {new Date().getFullYear()} {PROFILE.fullName} · Personal Studio
    </p>
  </footer>
);
