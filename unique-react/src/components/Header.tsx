import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
import { navLinks } from '../data/site';

const routeMap: Record<string, string> = {
  Home: '/',
  About: '/about',
  Gallery: '/gallery',
  Contact: '/contact',
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      if (isHome) {
        setScrolled(window.scrollY >= window.innerHeight - 10);
      } else {
        setScrolled(window.scrollY > 60);
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // On non-home pages, always show solid header
  const showSolid = isHome ? scrolled : true;

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${showSolid ? 'border-b border-black/10 bg-white/90 backdrop-blur' : 'border-b border-white/10'
      }`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logotoo.png" alt="Unique Facility Solutions" className="h-16 sm:h-20 w-auto rounded-lg" />
          <span className={`text-lg sm:text-xl font-bold tracking-wide ${showSolid ? 'text-navy-blue' : 'text-white'}`}>
            Unique <span className="text-[#2AA73B]">Facility Solutions</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === (routeMap[link.label] || '/');
              return (
                <li key={link.label}>
                  <Link
                    to={routeMap[link.label] || '/'}
                    className={`relative group inline-flex items-center px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 ${
                      isActive
                        ? showSolid
                          ? 'bg-navy-blue text-white shadow-md shadow-navy-blue/20'
                          : 'bg-white/20 text-white backdrop-blur'
                        : showSolid
                          ? 'text-navy-blue/60 hover:text-navy-blue hover:bg-navy-blue/6'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                    {/* Animated underline for non-active links */}
                    {!isActive && (
                      <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 w-0 rounded-full transition-all duration-300 group-hover:w-4/5 ${showSolid ? 'bg-primary-green' : 'bg-white'}`} />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`rounded-full border p-2 md:hidden transition-colors duration-300 ${showSolid ? 'border-black/10 text-navy-blue' : 'border-white/30 text-white'}`}>
          {open ? <XIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
        </button>
      </div>

      {open &&
        <nav aria-label="Mobile" className="border-t border-black/5 bg-white md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={routeMap[link.label] || '/'}
                  onClick={() => setOpen(false)}
                  className={`block py-2 text-xs uppercase tracking-[0.2em] text-navy-blue/70 ${location.pathname === (routeMap[link.label] || '/') ? 'font-bold text-navy-blue' : ''}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      }
    </header>
  );
}