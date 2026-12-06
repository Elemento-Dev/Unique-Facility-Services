import { Link } from 'react-router-dom';
import { usePageTitle } from '../lib/usePageTitle';

export function NotFoundPage() {
  usePageTitle('Page Not Found');

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-light-mint px-5 pb-20 pt-32 text-center">
      <div>
        <p className="eyebrow font-semibold text-navy-blue/50">404</p>
        <h1 className="mt-4 text-4xl font-extralight tracking-tight text-navy-blue sm:text-6xl">
          Page not <span className="font-display italic font-bold">found.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-navy-blue/70 sm:text-base">
          The page you're looking for doesn't exist or has moved.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-navy-blue px-7 py-3.5 text-xs sm:text-2xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-navy-blue/85"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-navy-blue/20 px-7 py-3.5 text-xs sm:text-2xs font-bold uppercase tracking-[0.2em] text-navy-blue transition-colors hover:bg-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
