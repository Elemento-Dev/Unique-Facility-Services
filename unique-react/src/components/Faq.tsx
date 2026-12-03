import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';
import { faqs } from '../data/site';

type FaqProps = {
  title?: React.ReactNode;
  description?: string;
  items?: typeof faqs;
};

export function Faq({
  title = <>Placeholder <span className="font-display italic">Heading?</span></>,
  description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod.',
  items = faqs,
}: FaqProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-5xl px-5 pb-32 sm:px-12 lg:px-16">
      <h2 className="text-center text-3xl font-extralight text-navy-blue sm:text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-sm text-center text-sm text-navy-blue/55">{description}</p>

      <div className="mt-10 space-y-3">
        {items.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={faq.question} className="rounded-2xl border border-navy-blue/10 bg-white">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left">
                
                <span className="text-sm text-navy-blue">{faq.question}</span>
                <PlusIcon
                  className={`h-4 w-4 shrink-0 text-navy-blue/50 transition-transform duration-300 ${
                  isOpen ? 'rotate-45' : ''}`
                  }
                  aria-hidden="true" />
                
              </button>
              <AnimatePresence initial={false}>
                {isOpen &&
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden">
                  
                    <p className="px-6 pb-5 text-sm leading-relaxed text-navy-blue/60">
                      {faq.answer}
                    </p>
                  </motion.div>
                }
              </AnimatePresence>
            </div>);

        })}
      </div>
    </section>);

}