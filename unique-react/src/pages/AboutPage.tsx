import React from 'react';
import { motion } from 'framer-motion';
import { HeartIcon, ShieldCheckIcon, LeafIcon } from 'lucide-react';


const values = [
  {
    icon: HeartIcon,
    title: 'Placeholder Value 1',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Placeholder Value 2',
    description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  },
  {
    icon: LeafIcon,
    title: 'Placeholder Value 3',
    description: 'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra.',
  },
];

const team = [
  { name: 'Placeholder Name 1', role: 'Placeholder Role', avatar: 'https://placehold.co/200x200/png?text=Team+1' },
  { name: 'Placeholder Name 2', role: 'Placeholder Role', avatar: 'https://placehold.co/200x200/png?text=Team+2' },
  { name: 'Placeholder Name 3', role: 'Placeholder Role', avatar: 'https://placehold.co/200x200/png?text=Team+3' },
  { name: 'Placeholder Name 4', role: 'Placeholder Role', avatar: 'https://placehold.co/200x200/png?text=Team+4' },
];

const storyPoints = [
  'Lorem ipsum dolor sit amet consectetur adipiscing',
  'Sed do eiusmod tempor incididunt ut labore',
  'Duis aute irure dolor in reprehenderit voluptate',
  'Excepteur sint occaecat cupidatat non proident',
];

export function AboutPage() {
  return (
    <>
      {/* Our Story Section — dark full-width with background image */}
      <section className="relative overflow-hidden bg-navy-blue pt-20">
        {/* Background image overlay */}
        <div className="absolute inset-0">
          <img
            src="/aboutusback.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-blue via-navy-blue/80 to-navy-blue/40" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-12 lg:px-16 sm:py-32">
          <div className="grid gap-16 lg:gap-24 md:grid-cols-2 items-start">

            {/* Left Column — Heading + Description + Button */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="border-l-4 border-primary-green pl-6">
                <h2 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl tracking-tight leading-[1.15]">
                  About Our<br />
                  <span className="font-display italic">Cleaning</span><br />
                  Company
                </h2>
              </div>
              <p className="mt-8 max-w-md text-base leading-relaxed text-white/60">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam lectus erat consectetur eu sapien eget, rhoncus consectetur sem.
              </p>
              <a
                href="/gallery"
                className="mt-8 inline-flex items-center rounded-full bg-primary-green px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-bold text-navy-blue transition-colors hover:bg-primary-green"
              >
                View Our Work
              </a>
            </motion.div>

            {/* Right Column — What We Do list */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-display italic text-primary-green sm:text-3xl">What We Do</h3>

              <div className="mt-10 space-y-10">
                {[
                  { title: 'Placeholder Service 1', desc: 'Lorem ipsum dolor sit consectetur adipiscing elit. Nullam lectus erat.' },
                  { title: 'Placeholder Service 2', desc: 'Lorem ipsum dolor sit consectetur adipiscing elit. Nullam lectus erat.' },
                  { title: 'Placeholder Service 3', desc: 'Lorem ipsum dolor sit consectetur adipiscing elit. Nullam lectus erat.' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-5">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-[0.15em] text-white">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-white/50">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-light-mint relative">
        <div className="absolute -top-px left-0 w-full overflow-hidden rotate-180 text-white" aria-hidden="true">
          <motion.div
            className="flex w-[200%]"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 5 }}
          >
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-12 w-1/2 sm:h-20 lg:h-28 shrink-0">
              <path d="M0 80V32c240-40 480 24 720 24s480-64 720-24v48z" fill="currentColor" />
            </svg>
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-12 w-1/2 sm:h-20 lg:h-28 shrink-0">
              <path d="M0 80V32c240-40 480 24 720 24s480-64 720-24v48z" fill="currentColor" />
            </svg>
          </motion.div>
        </div>

        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-12 lg:px-16 sm:py-32">
          <div className="grid gap-16 grid-cols-1 md:grid-cols-12 items-start">
            {/* Sticky Left Column */}
            <div className="md:col-span-5 md:sticky md:top-32">
              <p className="eyebrow text-navy-blue/50 font-semibold tracking-widest">Placeholder Tag</p>
              <h2 className="mt-4 text-3xl font-extralight text-navy-blue sm:text-4xl md:text-5xl tracking-tight leading-tight">
                Our <br className="hidden md:block" />
                <span className="font-display italic font-bold">Values.</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-navy-blue/60 max-w-sm">
                These core principles guide everything we do, ensuring we deliver exceptional service and build lasting relationships with our clients.
              </p>
            </div>

            {/* Scrolling Right Column */}
            <div className="md:col-span-7 space-y-8">
              {values.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group flex flex-col sm:flex-row gap-6 sm:gap-8 rounded-[2rem] bg-white/70 backdrop-blur p-8 sm:p-10 shadow-lg border border-white/40 hover:bg-white transition-colors duration-500"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-pale-green transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                    <item.icon className="h-7 w-7 text-navy-blue" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy-blue">{item.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-navy-blue/70">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute -bottom-px left-0 w-full overflow-hidden text-white" aria-hidden="true">
          <motion.div
            className="flex w-[200%]"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 5 }}
          >
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-12 w-1/2 sm:h-20 lg:h-28 shrink-0">
              <path d="M0 80V32c240-40 480 24 720 24s480-64 720-24v48z" fill="currentColor" />
            </svg>
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-12 w-1/2 sm:h-20 lg:h-28 shrink-0">
              <path d="M0 80V32c240-40 480 24 720 24s480-64 720-24v48z" fill="currentColor" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-12 lg:px-16 sm:py-32">
        <div className="text-center mb-16">
          <p className="eyebrow text-navy-blue/50 font-semibold tracking-widest">Placeholder Tag</p>
          <h2 className="mt-4 text-4xl font-extralight text-navy-blue sm:text-5xl tracking-tight">
            Meet The <span className="font-display italic font-bold">Team.</span>
          </h2>
          <p className="mt-4 mx-auto max-w-md text-sm leading-relaxed text-navy-blue/60">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group text-center"
            >
              <div className="overflow-hidden rounded-[2rem] mx-auto w-full max-w-[220px]">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <h3 className="mt-5 text-sm font-bold uppercase tracking-[0.15em] text-navy-blue">{member.name}</h3>
              <p className="mt-1 text-xs text-navy-blue/50 uppercase tracking-widest">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </>
  );
}
