import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
import { navLinks } from '../data/site';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      if (isHome) {
        // Switch to the white bar once the navy hero (55vh) has scrolled under the header
        setScrolled(window.scrollY >= window.innerHeight * 0.45);
      } else {
        setScrolled(window.scrollY > 60);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
    // Jump straight to the top; html has scroll-behavior: smooth, which would otherwise animate through the old page
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  // Home starts in brand blue, then switches to the solid white bar
  const isTopHome = isHome && !scrolled;
  const showSolid = true;
  const isActive = (href: string) => {
    if (href === '/#services') {
      return isHome && location.hash === '#services';
    }

    return href === '/' ? isHome && !location.hash : location.pathname === href;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
      isTopHome
        ? 'border-b border-white/10 bg-navy-blue shadow-lg shadow-navy-blue/10'
        : showSolid
          ? 'border-b border-black/10 bg-white'
          : 'border-b border-white/10 bg-transparent'
    }`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img src="/logotoo.png" alt="Unique Facility Solutions" className="h-12 w-auto rounded-lg sm:h-16 lg:h-20" />
          <span className={`truncate text-sm font-bold tracking-wide sm:text-lg lg:text-xl ${isTopHome ? 'text-white' : showSolid ? 'text-navy-blue' : 'text-white'}`}>
            Unique <span className={`${isTopHome ? 'text-primary-green' : 'text-[#2AA73B]'}`}>Facility Solutions</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className={`relative group inline-flex items-center px-4 py-2 rounded-full text-xs sm:text-2xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 ${
                      active
                        ? isTopHome
                          ? 'bg-white text-navy-blue shadow-md shadow-white/20'
                          : showSolid
                            ? 'bg-navy-blue text-white shadow-md shadow-navy-blue/20'
                            : 'bg-white/20 text-white backdrop-blur'
                        : isTopHome
                          ? 'text-white/75 hover:text-white hover:bg-white/10'
                          : showSolid
                            ? 'text-navy-blue/60 hover:text-navy-blue hover:bg-navy-blue/[0.06]'
                            : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                    {!active && (
                      <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 w-0 rounded-full transition-all duration-300 group-hover:w-4/5 ${isTopHome ? 'bg-white' : showSolid ? 'bg-primary-green' : 'bg-white'}`} />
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
          className={`flex h-11 w-11 items-center justify-center rounded-full border md:hidden transition-colors duration-300 ${isTopHome ? 'border-white/20 text-white' : showSolid ? 'border-black/10 text-navy-blue' : 'border-white/30 text-white'}`}>
          {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {open &&
        <nav aria-label="Mobile" className="border-t border-black/5 bg-white md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className={`block min-h-[44px] py-3 text-sm uppercase tracking-[0.18em] text-navy-blue/70 ${isActive(link.href) ? 'font-bold text-navy-blue' : ''}`}>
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