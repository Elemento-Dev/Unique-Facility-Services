import { motion } from 'framer-motion';
import { stats } from '../data/site';

const bullets = [
  {
    title: 'END OF LEASE EXPERTS',
    body: 'Our bond back guaranteed cleans cover every detail agents look for, so you can hand back the keys with confidence.'
  },
  {
    title: 'COMMERCIAL READY',
    body: 'Flexible, scheduled cleaning for offices, retail spaces, and facilities, tailored to your business hours and needs.'
  },
  {
    title: 'RELIABLE AND THOROUGH',
    body: 'We show up on time, work to a detailed checklist, and don’t leave until the job is done right.'
  },
  {
    title: 'LOCAL PROPERTY PARTNERS',
    body: 'We’re proud to work alongside a local real estate agency, delivering inspection-ready results for their properties.'
  }
];

export function MintFeature() {
  return (
    <section id="about" className="relative bg-light-mint min-h-screen flex flex-col justify-center">
      <div className="absolute -top-px left-0 w-full overflow-hidden rotate-180 text-white" aria-hidden="true">
        <motion.div 
          className="flex w-[200%]"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 5 }}
        >
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="-mr-px h-12 w-1/2 sm:h-20 lg:h-28 shrink-0">
            <path
              d="M0 80V32c240-40 480 24 720 24s480-64 720-24v48z"
              fill="currentColor" />
          </svg>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="-mr-px h-12 w-1/2 sm:h-20 lg:h-28 shrink-0">
            <path
              d="M0 80V32c240-40 480 24 720 24s480-64 720-24v48z"
              fill="currentColor" />
          </svg>
        </motion.div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-12 lg:px-16 sm:pb-32 sm:pt-40">
        
        {/* Expanded Stats Section */}
        <dl className="grid grid-cols-1 gap-10 sm:grid-cols-3 text-center sm:gap-16 border-b border-navy-blue/10 pb-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}>
              
              <dd className="text-5xl font-extralight text-navy-blue sm:text-7xl">
                {stat.value}
              </dd>
              <dt className="eyebrow mt-4 text-navy-blue/70 font-semibold tracking-widest uppercase text-sm">{stat.label}</dt>
            </motion.div>
          ))}
        </dl>

        <div className="mt-20 lg:mt-24 grid items-center gap-16 lg:gap-24 md:grid-cols-2">
          <div className="md:pr-8 lg:pr-12">
            <p className="eyebrow flex items-center gap-2 text-navy-blue/50 uppercase tracking-widest text-sm font-semibold">
              WHY CHOOSE US
            </p>
            <h2 className="mt-5 max-w-xl text-4xl font-extralight leading-tight text-navy-blue sm:text-5xl lg:text-6xl tracking-tight">
              Cleaning You Can
              <br />
              <span className="font-display italic font-bold">Trust.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-navy-blue/70">
              At Unique Facility Solutions, we specialise in end of lease and commercial cleaning across Adelaide. We take the stress out of cleaning with reliable service, close attention to detail, and results that stand up to inspection.
            </p>

            <ul className="mt-10 space-y-6">
              {bullets.map((item) => (
                <li key={item.title} className="border-t border-navy-blue/10 pt-6">
                  <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-navy-blue">

                    {item.title}
                  </p>
                  {item.body && (
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-navy-blue/65">
                      {item.body}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="w-full relative mx-auto max-w-lg"
          >
            <img
              src="/kitchen-before-after.webp"
              alt="Kitchen benchtop before and after a clean: crumbs and spills on the left, spotless on the right"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-2xl" />
          </motion.div>
        </div>
      </div>

      <div className="absolute -bottom-px left-0 w-full overflow-hidden text-white" aria-hidden="true">
        <motion.div 
          className="flex w-[200%]"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 5 }}
        >
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="-mr-px h-12 w-1/2 sm:h-20 lg:h-28 shrink-0">
            <path
              d="M0 80V32c240-40 480 24 720 24s480-64 720-24v48z"
              fill="currentColor" />
          </svg>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="-mr-px h-12 w-1/2 sm:h-20 lg:h-28 shrink-0">
            <path
              d="M0 80V32c240-40 480 24 720 24s480-64 720-24v48z"
              fill="currentColor" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}