import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { testimonials } from '../data/site';

const toneClasses: Record<string, string> = {
  white: 'bg-white',
  blue: 'bg-[#dcebf7]',
  mint: 'bg-light-mint'
};

export function Testimonials() {
  const [index, setIndex] = useState(0);

  const move = (dir: number) =>
  setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  const ordered = [
  testimonials[index],
  testimonials[(index + 1) % testimonials.length],
  testimonials[(index + 2) % testimonials.length]];


  return (
    <section className="mx-auto max-w-7xl px-5 pb-32 sm:px-12 lg:px-16">
      <div className="mb-6 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous testimonial"
          className="rounded-full border border-navy-blue/15 p-2 text-navy-blue transition-colors hover:bg-navy-blue hover:text-white">
          
          <ChevronLeftIcon className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next testimonial"
          className="rounded-full border border-navy-blue/15 p-2 text-navy-blue transition-colors hover:bg-navy-blue hover:text-white">
          
          <ChevronRightIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {ordered.map((item, i) =>
          <motion.figure
            key={item.name}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: i === 1 ? 24 : 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`relative rounded-3xl px-7 pb-8 pt-12 text-center ${toneClasses[item.tone]}`}>
            
              <img
              src={item.avatar}
              alt={item.name}
              className="absolute -top-7 left-1/2 h-14 w-14 -translate-x-1/2 rounded-full border-4 border-white object-cover" />
            
              <blockquote className="text-sm leading-relaxed text-navy-blue/70">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-navy-blue/10 pt-4">
                <p className="text-xs sm:text-2xs uppercase tracking-[0.2em] text-navy-blue">{item.name}</p>
                <p className="mt-1 text-xs sm:text-2xs uppercase tracking-[0.16em] text-navy-blue/45">
                  {item.role}
                </p>
              </figcaption>
            </motion.figure>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-10 flex justify-center gap-2">
        {testimonials.map((t, i) =>
        <button
          key={t.name}
          type="button"
          onClick={() => setIndex(i)}
          aria-label={`Show testimonial ${i + 1}`}
          aria-current={i === index}
          className={`h-1.5 rounded-full transition-all ${
          i === index ? 'w-6 bg-navy-blue' : 'w-1.5 bg-navy-blue/20'}`
          } />

        )}
      </div>
    </section>);

}