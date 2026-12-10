import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Github, Linkedin, Mail, Menu, Moon, Sun, X, Download, Eye,
} from 'lucide-react';
import { profile, nav } from '../data/portfolio';

function BrandMark() {
  return (
    <svg
      width="42"
      height="30"
      viewBox="0 0 44 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-svg"
    >
      {/* Clean non-overlapping geometric AG monogram */}
      <path
        d="M4 26L11 6L18 26"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.8 19.5H15.2"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M39 11.2C37.4 7.8 34.4 6 30.8 6C25.5 6 22.5 10.2 22.5 16C22.5 21.8 25.6 26 31 26C35.8 26 39.2 22.8 39.2 17.2H31.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const isActive = (to) => {
    if (to === '/') return pathname === '/';
    return pathname.startsWith(to);
  };

  return (
    <>
      <header className="header">
        <div className="nav-inner">
          <Link to="/" className="brand" aria-label="Aryan Gupta Home">
            <BrandMark />
          </Link>

          <nav className="nav-pill" aria-label="Primary navigation">
            {nav.map(([label, to]) => {
              const active = isActive(to);
              return (
                <Link key={to} to={to} className={`nav-link ${active ? 'active' : ''}`}>
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="nav-link-text">{label}</span>
                </Link>
              );
            })}
            <span className="nav-divider" aria-hidden="true" />
            <div className="nav-resume-group">
              <a
                className="nav-icon-btn"
                href={profile.resume}
                download
                title="Download Resume"
                aria-label="Download Resume"
              >
                <Download size={14} />
                <span>CV</span>
              </a>
              <a
                className="nav-icon-btn nav-icon-btn--ghost"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                title="View CV"
                aria-label="View CV"
              >
                <Eye size={14} />
              </a>
            </div>
          </nav>

          <button
            className="menu"
            aria-label="Toggle navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              className="nav-mobile"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile navigation"
            >
              {nav.map(([label, to]) => (
                <Link key={to} to={to} className={isActive(to) ? 'active' : ''}>
                  {label}
                </Link>
              ))}
              <div className="resume-actions mobile-resume">
                <a className="button resume" href={profile.resume} download>
                  <Download size={14} /> Download CV
                </a>
                <a
                  className="button button--secondary resume-view"
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Eye size={15} /> View CV
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* ── Fixed Bottom-Left Social Rail ── */}
      <aside className="corner-socials" aria-label="Social links">
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
          <Linkedin size={18} />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
          <Github size={18} />
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
          <Mail size={18} />
        </a>
      </aside>

      {/* ── Fixed Bottom-Right Theme Toggle ── */}
      <button
        className="corner-theme-toggle"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'grid', placeItems: 'center' }}
          >
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </motion.span>
        </AnimatePresence>
      </button>
    </>
  );
}
