import { Link } from 'react-router-dom';
import { footerColumns } from '../data/site';

const routeMap: Record<string, string> = {
  Home: '/',
  'About Us': '/about',
  // Gallery: '/gallery',
  'Contact Us': '/contact',
};

export function Footer() {
  return (
    <>
    <footer className="border-t border-navy-blue/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:px-12 lg:px-16">
        <div>
          <Link to="/" className="flex items-center transition-opacity duration-300 hover:opacity-80">
            <img src="/footernew.png" alt="Unique Facility Solutions" loading="lazy" className="h-24 w-auto object-contain" />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy-blue/55">
            Trusted end of lease and commercial cleaning across Adelaide. Reliable, thorough, and guaranteed spotless.
          </p>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="eyebrow text-navy-blue/45">{column.title}</h3>
            <ul className="mt-2">
              {column.links.map((link) => {
                const to = routeMap[link];
                return (
                  <li key={link}>
                    {to ? (
                      <Link
                        to={to}
                        className="inline-flex min-h-[44px] items-center text-sm text-navy-blue/70 transition-colors hover:text-navy-blue"
                      >
                        {link}
                      </Link>
                    ) : (
                      <span className="inline-flex min-h-[44px] items-center text-sm text-navy-blue/70">
                        {link}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className="eyebrow text-navy-blue/45">Get a Quote</h3>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-blue/60">
            Ready for a spotless space?
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-navy-blue px-5 py-3 text-xs sm:text-2xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary-green"
          >
            Request a Quote
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl border-t border-navy-blue/10 px-5 py-6 sm:px-12 lg:px-16">
        <p className="text-xs sm:text-2xs uppercase tracking-[0.18em] text-navy-blue/60">
          © {new Date().getFullYear()} Unique Facility Solutions. All rights reserved.
        </p>
      </div>
    </footer>
    <div className="mt-0 border-t border-slate-200/60 bg-black px-4 py-4 text-center text-xs text-white/80 sm:px-6 lg:px-8">
      Designed by ElementoDev
    </div>
    </>
  );
}