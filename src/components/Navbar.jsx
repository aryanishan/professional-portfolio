import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Github, Linkedin, Mail, Menu, Moon, Sun, X, Download, Eye,
} from 'lucide-react';
import { profile, nav } from '../data/portfolio';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);

  const isActive = (to) => {
    if (to === '/') return pathname === '/';
    return pathname.startsWith(to);
  };

  return (
    <header className="header">
      <div className="shell nav-wrap">
        <Link to="/" className="brand">A<span>.</span></Link>

        <nav className={open ? 'nav open' : 'nav'}>
          {nav.map(([label, to]) => (
            <Link key={to} to={to} className={isActive(to) ? 'active' : ''}>
              {label}
            </Link>
          ))}
          <div className="resume-actions mobile-resume">
            <a className="button resume" href={profile.resume} download>
              <Download size={14} /> Resume
            </a>
            <a
              className="button button--secondary resume-view"
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View CV"
              title="View CV"
            >
              <Eye size={15} /> View CV
            </a>
          </div>
        </nav>

        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>

        <div className="resume-actions desktop-resume">
          <a className="button resume" href={profile.resume} download>
            <Download size={14} /> Resume
          </a>
          <a
            className="button button--secondary resume-view"
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View CV"
            title="View CV"
          >
            <Eye size={15} />
          </a>
        </div>

        <button className="menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
