import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Github, Linkedin, Mail, Menu, Moon, Sun, X, Download,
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
          <a className="button resume mobile-resume" href={profile.resume} download>
            <Download size={14} /> Resume
          </a>
        </nav>

        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>

        <a className="button resume desktop-resume" href={profile.resume} download>
          <Download size={14} /> Resume
        </a>

        <button className="menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
