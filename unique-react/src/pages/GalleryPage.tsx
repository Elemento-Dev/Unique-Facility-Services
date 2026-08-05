import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal2 } from '../components/ui/reveal2';
import { Check } from 'lucide-react';

const categories = ['All', 'Category 1', 'Category 2', 'Category 3'];

const galleryItems = [
  {
    id: 1,
    category: 'Category 1',
    heading: "Placeholder Heading 1",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    beforeImage: { src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop&sat=-100", alt: "Before" },
    afterImage: { src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop", alt: "After" },
    highlights: [
      { id: "h1", icon: <Check className="size-5" />, title: "Placeholder Highlight 1", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      { id: "h2", icon: <Check className="size-5" />, title: "Placeholder Highlight 2", description: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." }
    ]
  },

  {
    id: 2,
    category: 'Category 2',
    heading: "Placeholder Heading 2",
    description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    beforeImage: { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop&sat=-100", alt: "Before" },
    afterImage: { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop", alt: "After" },
    highlights: [
      { id: "h1", icon: <Check className="size-5" />, title: "Placeholder Highlight 3", description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore." }
    ]
  },
  {
    id: 3,
    category: 'Category 3',
    heading: "Placeholder Heading 3",
    description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    beforeImage: { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop&sat=-100", alt: "Before" },
    afterImage: { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop", alt: "After" },
    highlights: [
      { id: "h1", icon: <Check className="size-5" />, title: "Placeholder Highlight 4", description: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit." }
    ]
  }
];

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden flex min-h-[60vh] items-center justify-center bg-navy-blue pt-20">
        <div className="absolute inset-0">
          <img
            src="/beforeafter.webp"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy-blue/70 via-navy-blue/50 to-navy-blue/20" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 text-center px-5"
        >
          <p className="eyebrow text-white/50 mb-4">Our Work</p>
          <h1 className="text-5xl font-extralight text-white sm:text-7xl tracking-tight">
            Before & <span className="font-display italic font-bold">After.</span>
          </h1>
          <p className="mt-6 max-w-lg mx-auto text-base leading-relaxed text-white/60">
            See the difference our professional cleaning services make. Drag the sliders below to compare.
          </p>
        </motion.div>
      </section>

      {/* Filter Tabs + Reveal List */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-12 lg:px-16 sm:py-32">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-7 py-2.5 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 ${activeFilter === cat
                ? 'bg-navy-blue text-white shadow-lg'
                : 'bg-white border border-navy-blue/10 text-navy-blue/60 hover:bg-navy-blue/5 hover:text-navy-blue'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Reveal Components List */}
        <div className="space-y-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={idx !== 0 ? "border-t border-navy-blue/10 pt-12" : ""}
              >
                <div className="w-full overflow-x-hidden">
                  <Reveal2 {...item} className="py-0 md:py-0" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
