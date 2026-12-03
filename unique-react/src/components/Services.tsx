import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react';

const serviceGroups = [
  {
    number: '01',
    tag: 'REGULAR & FACILITY CLEANING',
    title: 'General & Facility Cleaning',
    image: '/aboutusback.webp',
    imageAlt: 'Mopping a gleaming tiled floor with cleaning supplies in the background',
    description: 'Ongoing, scheduled cleaning for commercial or residential spaces, from workplaces and facilities to family homes.',
    inclusionNote: '',
    highlights: [
      'Office & workplace cleaning',
      'Retail & showroom cleaning',
      'Commercial, government & community facilities',
      'Industrial & warehouse cleaning',
      'Scheduled & contract cleaning',
      'Regular house cleaning',
    ],
    services: [
      'Common-area, amenities & staff-room cleaning',
      'Rubbish & bin management',
      'Kitchen & bathroom cleaning',
      'Floor care: vacuuming, mopping, tile & grout, and scrubbing',
    ],
  },
  {
    number: '02',
    tag: 'END OF LEASE & TURNOVER',
    title: 'End of Lease & Property Turnover',
    image: '/kitchen-clean.webp',
    imageAlt: 'Spotless kitchen benchtop ready for a rental inspection',
    description: 'One-off, deadline-driven cleans for properties changing hands. A flexible bundle for tenants, landlords, agents and builders.',
    inclusionNote: 'Carpet, window and track, garden, gutter, or air-conditioner filter cleaning can be included when needed for inspections or handover.',
    highlights: [
      'Deep cleaning',
      'Vacate / move-in / move-out cleaning',
      'Vacant property & pre-sale cleaning',
      'Property presentation cleaning',
      'Builders & post-construction / final handover cleans',
      'Rental property preparation',
    ],
    services: [],
  },
  {
    number: '03',
    tag: 'SPECIALIST & ADD-ONS',
    title: 'Specialist & Add-On Services',
    image: '/beforeafter.webp',
    imageAlt: 'Before and after comparison of a sofa after upholstery cleaning',
    description: 'Skill- and equipment-based services, available on their own or bundled into a regular clean or property turnover.',
    inclusionNote: '',
    highlights: [
      'Carpet & upholstery',
      'Windows & glass',
      'Pressure washing & exterior',
      'Garden & property maintenance',
      'Gutter & roof-area cleaning',
      'Air conditioning & vent cleaning',
      'Cobwebs, high-touch & detailed cleaning',
    ],
    services: [],
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-12 sm:py-28 lg:px-16">
      {serviceGroups.map((service, index) => (
        <motion.article
          key={service.number}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid items-center gap-8 border-t border-navy-blue/[0.12] py-12 sm:py-16 md:grid-cols-2 md:gap-14 lg:gap-20"
        >
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className={`aspect-[5/4] w-full rounded-2xl object-cover ${index % 2 === 1 ? 'md:order-2' : ''}`}
          />

          <div className={index % 2 === 1 ? 'md:order-1' : ''}>
            <div className="flex items-center gap-4">
              <span className="font-display text-3xl italic text-primary-green">{service.number}</span>
              <p className="eyebrow text-xs font-semibold text-navy-blue/55">{service.tag}</p>
            </div>
            <h2 className="mt-4 text-3xl leading-tight text-navy-blue sm:text-4xl">
              {service.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-navy-blue/70 sm:text-base">
              {service.description}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-navy-blue/85">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-green" aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {service.inclusionNote && (
              <p className="mt-5 border-l-2 border-primary-green/50 pl-4 text-xs leading-relaxed text-navy-blue/60">
                {service.inclusionNote}
              </p>
            )}

            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 border-b border-primary-green pb-1 pt-3 text-sm font-semibold text-navy-blue transition-colors hover:text-primary-green"
            >
              Get a Quote
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.article>
      ))}
    </section>
  );
}