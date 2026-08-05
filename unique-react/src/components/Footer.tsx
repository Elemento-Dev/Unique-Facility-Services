import React from 'react';
import { Link } from 'react-router-dom';
import { footerColumns } from '../data/site';

const routeMap: Record<string, string> = {
  Home: '/',
  About: '/about',
  Gallery: '/gallery',
  Contact: '/contact',
};

export function Footer() {
  return (
    <>
    <footer className="border-t border-navy-blue/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 sm:px-12 lg:px-16">
        <div>
          <Link to="/" className="flex items-center transition-opacity duration-300 hover:opacity-80">
            <img src="/footernew.png" alt="Unique Facility Solutions" className="h-24 w-auto object-contain" />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy-blue/55">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
          </p>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="eyebrow text-navy-blue/45">{column.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => {
                const to = routeMap[link];
                return (
                  <li key={link}>
                    {to ? (
                      <Link
                        to={to}
                        className="text-sm text-navy-blue/60 transition-colors hover:text-navy-blue"
                      >
                        {link}
                      </Link>
                    ) : (
                      <a
                        href="#"
                        className="text-sm text-navy-blue/60 transition-colors hover:text-navy-blue"
                      >
                        {link}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto max-w-7xl border-t border-navy-blue/10 px-5 py-6 sm:px-12 lg:px-16">
        <p className="text-[11px] uppercase tracking-[0.18em] text-navy-blue/40">
          © 2024 Unique Facility Solutions. All rights reserved.
        </p>
      </div>
    </footer>
    <div className="mt-0 border-t border-slate-200/60 bg-black px-4 py-4 text-center text-xs text-white/80 sm:px-6 lg:px-8">
      Designed by{' '}
      <a
        href="https://lacedra.lk/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold underline-offset-4 transition hover:opacity-90 hover:underline"
      >
        <span style={{ color: '#ffe600ee' }}>LA&apos;</span>
        <span className="text-white">CEDRA</span>
      </a>
    </div>
    </>
  );
}