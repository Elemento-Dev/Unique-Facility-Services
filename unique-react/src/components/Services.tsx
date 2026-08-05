import React from 'react';
import { motion } from 'framer-motion';
import { ClockIcon } from 'lucide-react';

function ExploreLink() {
  return (
    <a
      href="#contact"
      className="mt-8 inline-flex items-center rounded-full border border-navy-blue/20 px-8 py-3 text-xs uppercase tracking-[0.2em] font-bold text-navy-blue transition-colors hover:bg-navy-blue hover:text-white">
      Placeholder Link
    </a>
  );
}

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-12 lg:px-16 sm:py-32 min-h-screen flex flex-col justify-center">
      {/* Service 1 */}
      <div className="grid items-center gap-12 lg:gap-20 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto w-full max-w-lg">
          
          <img
            src="https://placehold.co/600x800/png?text=Placeholder+Image"
            alt="Placeholder image"
            className="aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-2xl" />
          
          <div className="absolute -right-2 top-8 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-8 sm:px-6 sm:py-4">
            <p className="text-xl font-light text-navy-blue sm:text-2xl">0X</p>
            <p className="eyebrow mt-1 text-navy-blue/60 font-medium text-[10px] sm:text-xs">Placeholder Text</p>
          </div>
        </motion.div>

        <div className="md:pl-10">
          <p className="eyebrow flex items-center gap-2 text-navy-blue/50 uppercase tracking-widest text-sm font-semibold">
            Placeholder Tag
          </p>
          <h2 className="mt-5 text-4xl text-navy-blue lg:text-5xl xl:text-6xl tracking-tight leading-[1.1]">
            <span className="font-extralight">Placeholder </span>
            <span className="font-display italic font-bold">Heading 1.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-navy-blue/70">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              'Lorem ipsum dolor sit amet consectetur',
              'Adipiscing elit sed do eiusmod tempor',
              'Incididunt ut labore et dolore magna aliqua',
              'Ut enim ad minim veniam quis nostrud'
            ].map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-navy-blue/80">

                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <ExploreLink />
        </div>
      </div>

      {/* Service 2 */}
      <div className="mt-32 lg:mt-48 grid items-center gap-12 lg:gap-20 md:grid-cols-2">
        <div className="md:order-1 md:pr-10">
          <p className="eyebrow flex items-center gap-2 text-navy-blue/50 uppercase tracking-widest text-sm font-semibold">
            <ClockIcon className="h-4 w-4" aria-hidden="true" />
            Placeholder Tag
          </p>
          <h2 className="mt-5 text-4xl text-navy-blue lg:text-5xl xl:text-6xl tracking-tight leading-[1.1]">
            <span className="font-extralight">Placeholder </span>
            <span className="font-display italic font-bold">Heading 2.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-navy-blue/70">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
          
          <ul className="mt-8 space-y-4">
            {[
              'Lorem ipsum dolor sit amet consectetur',
              'Adipiscing elit sed do eiusmod tempor',
              'Incididunt ut labore et dolore magna aliqua',
              'Ut enim ad minim veniam quis nostrud'
            ].map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-navy-blue/80">

                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <ExploreLink />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto w-full max-w-lg md:order-2">
          
          <img
            src="https://placehold.co/600x600/png?text=Placeholder+Image"
            alt="Placeholder image"
            className="aspect-square w-full rounded-[2.5rem] object-cover shadow-2xl" />
          
          <div className="absolute -left-4 -top-8 rounded-2xl bg-white/95 px-6 py-4 shadow-xl backdrop-blur sm:-left-8">
            <p className="text-2xl font-light text-navy-blue">00/0</p>
            <p className="eyebrow mt-1 text-navy-blue/60 font-medium">Placeholder Text</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}