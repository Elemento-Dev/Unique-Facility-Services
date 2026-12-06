import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2Icon, Loader2Icon } from 'lucide-react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function QuoteSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    window.setTimeout(() => setStatus('success'), 900);
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 pb-32 sm:px-12 lg:px-16">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#dcebf7]">
        <img
          src="/contactgg.jpg"
          alt="Contact background"
          className="h-[460px] w-full object-cover sm:h-[560px]" />
        

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 m-auto h-max w-[calc(100%-2.5rem)] max-w-md rounded-3xl bg-white/90 px-7 py-8 text-center shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] backdrop-blur-md sm:w-full">
          
          <h2 className="text-3xl font-extralight text-navy-blue sm:text-4xl">
            Placeholder <span className="font-display italic">Heading</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xs text-sm text-navy-blue/60">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod.
          </p>

          {status === 'success' ?
          <p className="mt-6 flex items-center justify-center gap-2 text-sm text-navy-blue">
              <CheckCircle2Icon className="h-4 w-4 text-primary-green" aria-hidden="true" />
              Thanks — your quote is on the way.
            </p> :

          <form onSubmit={submit} className="mt-6" noValidate>
              <label htmlFor="quote-email" className="sr-only">
                Email address
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                id="quote-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="you@email.com"
                aria-invalid={status === 'error'}
                className={`flex-1 rounded-full border bg-white px-5 py-3 text-sm text-navy-blue placeholder:text-navy-blue/35 focus:outline-none focus:ring-2 focus:ring-mint-400 ${
                status === 'error' ? 'border-red-400' : 'border-navy-blue/10'}`
                } />
              
                <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-blue px-7 py-3 text-xs sm:text-2xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-navy-blue/85 disabled:opacity-60">
                
                  {status === 'loading' &&
                <Loader2Icon className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                }
                  Get quote
                </button>
              </div>
              {status === 'error' &&
            <p role="alert" className="mt-2 text-xs text-red-500">
                  Please enter a valid email address.
                </p>
            }
            </form>
          }
        </motion.div>
      </div>
    </section>);

}