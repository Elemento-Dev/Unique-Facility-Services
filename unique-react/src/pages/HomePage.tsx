import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Services } from '../components/Services';
import { MintFeature } from '../components/MintFeature';
import { Faq } from '../components/Faq';
import { usePageTitle } from '../lib/usePageTitle';

export function HomePage() {
  usePageTitle(
    undefined,
    'End of lease and commercial cleaning across Adelaide. Bond back guaranteed, free no-obligation quotes, 7 days a week.',
  );

  return (
    <>
      <section className="relative overflow-hidden flex min-h-[55vh] items-center justify-center bg-navy-blue pt-20">
        <div className="absolute inset-0">
          <img
            src="/1.webp"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-blue/75 via-navy-blue/35 to-navy-blue/20" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-navy-blue/80 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 px-5 text-center"
        >
          <div className="mx-auto max-w-4xl rounded-[2rem] bg-gradient-to-r from-navy-blue/60 via-navy-blue/45 to-navy-blue/60 px-5 py-5 shadow-xl shadow-navy-blue/20 backdrop-blur-[2px] sm:px-8 sm:py-6">

            <h1 className="mt-6 text-4xl font-light text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-7xl tracking-tight">
              Clean done <span className="font-display italic font-bold">right.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-wrap-balance text-base leading-relaxed text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] sm:text-lg">
              End of lease and commercial cleaning across Adelaide. Detailed, inspection‑ready results from a reliable local team.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 pb-1">
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-navy-blue transition-colors hover:bg-primary-green sm:text-[11px]"
              >
                Get a free quote
              </Link>
              <p className="text-[15px] font-medium text-white/95 sm:text-[15px] md:text-[16px]">
                Bond back guaranteed · Free, no-obligation quotes · Servicing Adelaide
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <Services />
      <MintFeature />
      <div className="pt-24 sm:pt-32">
        {/* <Testimonials /> */}
        <Faq
          title={<>Frequently Asked <span className="font-display italic">Questions?</span></>}
          description="Answers to common questions about our services, pricing, and process."
        />
        {/* <QuoteSection /> */}
      </div>
    </>
  );
}
