import { useEffect, useRef, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Certifications from './pages/Certifications';
import CertificationDetail from './pages/CertificationDetail';
import Skills from './pages/Skills';
import SkillDetail from './pages/SkillDetail';
import About from './pages/About';
import Contact from './pages/Contact';
import { Button } from './components/UI';
import { ScrollProgress } from './components/ScrollReveal';
import Seo from './components/Seo';
import { nav } from './data/portfolio';

const NAV_ROUTES = nav.map(([, to]) => to);
const EASE = [0.22, 1, 0.36, 1];

function getNavIndex(pathname) {
  if (pathname === '/') return 0;
  const idx = NAV_ROUTES.findIndex((route) => route !== '/' && pathname.startsWith(route));
  return idx;
}

const pageVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir > 0 ? 52 : -52,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.34, ease: EASE },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir > 0 ? -42 : 42,
    transition: { duration: 0.2, ease: EASE },
  }),
};

function NotFound() {
  return (
    <>
      <Seo title="Not found" description="Page not found." />
      <section className="not-found">
        <h1>Page not found.</h1>
        <p>The page you requested does not exist.</p>
        <Button to="/">Back home</Button>
      </section>
    </>
  );
}

function GridBackground() {
  return (
    <div className="bg-grid" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={i} className="bg-grid-line" />
      ))}
    </div>
  );
}

function useSwipeNavigation() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const touchStartRef = useRef(null);
  const wheelLockRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef(null);

  const stepNav = useCallback(
    (delta) => {
      const currentIdx = getNavIndex(pathname);
      if (currentIdx === -1) return;
      const targetIdx = currentIdx + delta;
      if (targetIdx < 0 || targetIdx >= NAV_ROUTES.length) return;
      navigate(NAV_ROUTES[targetIdx]);
    },
    [pathname, navigate]
  );

  useEffect(() => {
    const isInteractiveZone = (target) =>
      Boolean(
        target?.closest?.(
          'input, textarea, select, [contenteditable="true"], .skill-marquee-container, .chart-container, .lightbox'
        )
      );

    const onTouchStart = (e) => {
      if (e.touches.length !== 1 || isInteractiveZone(e.target)) {
        touchStartRef.current = null;
        return;
      }
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        time: Date.now(),
      };
    };

    const onTouchEnd = (e) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || !e.changedTouches.length) return;

      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      const elapsed = Date.now() - start.time;

      if (elapsed > 750) return;
      if (Math.abs(dx) < 60) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.45) return;

      // Swipe right (dx > 0) -> next nav topic; swipe left (dx < 0) -> previous nav topic
      stepNav(dx > 0 ? 1 : -1);
    };

    const onWheel = (e) => {
      if (isInteractiveZone(e.target)) return;
      const now = Date.now();
      if (now < wheelLockRef.current) return;

      // Strictly horizontal trackpad swipe
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.6 || Math.abs(e.deltaX) < 12) {
        return;
      }

      wheelAccumRef.current += e.deltaX;
      clearTimeout(wheelResetTimerRef.current);
      wheelResetTimerRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 180);

      if (Math.abs(wheelAccumRef.current) >= 70) {
        const delta = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        wheelLockRef.current = now + 650;
        stepNav(delta);
      }
    };

    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (isInteractiveZone(e.target)) return;
      if (e.key === 'ArrowRight') {
        stepNav(1);
      } else if (e.key === 'ArrowLeft') {
        stepNav(-1);
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      clearTimeout(wheelResetTimerRef.current);
    };
  }, [stepNav]);
}

function AnimatedRoutes() {
  const location = useLocation();
  const lastPathRef = useRef(location.pathname);

  const prevIdx = getNavIndex(lastPathRef.current);
  const nextIdx = getNavIndex(location.pathname);
  const direction =
    prevIdx !== -1 && nextIdx !== -1 && nextIdx !== prevIdx
      ? nextIdx > prevIdx
        ? 1
        : -1
      : 1;

  useEffect(() => {
    lastPathRef.current = location.pathname;
  }, [location.pathname]);

  useSwipeNavigation();

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={location.pathname}
        custom={direction}
        variants={pageVariants}
        initial="enter"
        animate="center"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/certifications/:slug" element={<CertificationDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/skills/:slug" element={<SkillDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function Layout({ children }) {
  return (
    <div className="site-frame">
      <GridBackground />
      <ScrollProgress />
      <Navbar />
      <main className="shell">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}
