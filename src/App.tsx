import { useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { SectionId } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { StackSection } from './components/StackSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EmptyRoomSection } from './components/EmptyRoomSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const THEME_STORAGE_KEY = 'vinayak-studio-theme-v3';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage access errors
    }
    return false;
  });

  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [isTrophyView, setIsTrophyView] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#1d1a1a' : '#eae4d9');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
  }, [isDark]);

  useEffect(() => {
    if (isTrophyView) return;

    const sectionIds: SectionId[] = [
      'home',
      'about',
      'stack',
      'projects',
      'certificates',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (sectionIds.includes(id)) setActiveSection(id);
        }
      },
      {
        rootMargin: '-26% 0px -46% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isTrophyView]);

  const handleSelectSection = (id: SectionId) => {
    if (isTrophyView) {
      setIsTrophyView(false);
      setActiveSection(id);
      window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 80);
      return;
    }

    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenFullTrophyWall = () => {
    setIsTrophyView(true);
    setActiveSection('certificates');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromTrophy = () => {
    setIsTrophyView(false);
    setActiveSection('certificates');
    window.setTimeout(() => {
      const target = document.getElementById('certificates');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 80);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip">
        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          isTrophyView={isTrophyView}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onSelectSection={handleSelectSection}
          onBackFromTrophy={handleBackFromTrophy}
        />

        <AnimatePresence mode="wait">
          {isTrophyView ? (
            <motion.main
              key="trophy-wall"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <EmptyRoomSection isDark={isDark} fullPage />
              <Footer />
            </motion.main>
          ) : (
            <motion.main
              key="studio-rooms"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <HeroSection
                isDark={isDark}
                onNavigate={(id) => handleSelectSection(id)}
              />
              <AboutSection isDark={isDark} />
              <StackSection />
              <ProjectsSection isDark={isDark} />
              <EmptyRoomSection
                isDark={isDark}
                onOpenFullTrophyWall={handleOpenFullTrophyWall}
              />
              <ContactSection isDark={isDark} />
              <Footer />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
