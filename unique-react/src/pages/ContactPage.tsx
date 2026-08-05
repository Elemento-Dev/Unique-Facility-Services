import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, MailIcon, MapPinIcon, CheckCircle2Icon, Loader2Icon } from 'lucide-react';
import { Faq } from '../components/Faq';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const contactInfo = [
  { icon: PhoneIcon, title: 'Placeholder Label', value: '+00 000 000 0000', subtitle: 'Lorem ipsum dolor sit' },
  { icon: MailIcon, title: 'Placeholder Label', value: 'placeholder@email.com', subtitle: 'Lorem ipsum dolor sit' },
  { icon: MapPinIcon, title: 'Placeholder Label', value: '123 Placeholder Street', subtitle: 'Lorem ipsum dolor sit' },
];

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    window.setTimeout(() => setStatus('success'), 1200);
  };

  return (
    <>
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden flex min-h-[60vh] items-center justify-center bg-navy-blue pt-20">
        <div className="absolute inset-0">
          <img
            src="/CUS.webp"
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
          <p className="eyebrow text-white/50 mb-4">Placeholder Tag</p>
          <h1 className="text-5xl font-extralight text-white sm:text-7xl tracking-tight">
            Contact <span className="font-display italic font-bold">Us.</span>
          </h1>
          <p className="mt-6 max-w-lg mx-auto text-base leading-relaxed text-white/60">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards — Modern */}
      <section className="mx-auto max-w-7xl px-5 sm:px-12 lg:px-16 -mt-16 relative z-10">
        <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mb-16 sm:mb-24">
          {contactInfo.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative rounded-[2rem] bg-white p-8 shadow-xl shadow-navy-blue/8 border border-navy-blue/6 overflow-hidden cursor-default"
            >
              {/* Subtle gradient accent top-right */}
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-primary-green/20 to-light-mint/60 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-80" />

              {/* Icon */}
              <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-blue to-navy-blue/80 shadow-lg shadow-navy-blue/20">
                <item.icon className="h-6 w-6 text-primary-green" />
              </div>

              {/* Label */}
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-navy-blue/40 mb-2">{item.title}</p>

              {/* Value */}
              <p className="text-lg font-semibold text-navy-blue leading-snug mb-3 group-hover:text-primary-green transition-colors duration-300">{item.value}</p>

              {/* Divider */}
              <div className="h-px w-10 bg-primary-green/40 mb-3 transition-all duration-300 group-hover:w-20" />

              {/* Subtitle */}
              <p className="text-sm text-navy-blue/50">{item.subtitle}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact Form + Map */}
        <div className="grid gap-12 lg:gap-20 grid-cols-1 md:grid-cols-2 pb-16 sm:pb-24">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow text-navy-blue/50 font-semibold tracking-widest">Placeholder Tag</p>
            <h2 className="mt-4 text-3xl font-extralight text-navy-blue sm:text-4xl md:text-5xl tracking-tight leading-[1.1]">
              Send A <span className="font-display italic font-bold">Message.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-navy-blue/60">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.
            </p>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 rounded-3xl bg-light-mint p-10 text-center"
              >
                <CheckCircle2Icon className="mx-auto h-12 w-12 text-primary-green" />
                <p className="mt-4 text-lg font-light text-navy-blue">Lorem ipsum dolor sit amet!</p>
                <p className="mt-2 text-sm text-navy-blue/60">Placeholder confirmation text.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs uppercase tracking-widest text-navy-blue/50 font-semibold mb-2">Placeholder Label</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Lorem ipsum"
                      className="w-full rounded-2xl border border-navy-blue/10 bg-white px-5 py-3.5 text-sm text-navy-blue placeholder:text-navy-blue/30 focus:outline-none focus:ring-2 focus:ring-mint-400 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs uppercase tracking-widest text-navy-blue/50 font-semibold mb-2">Placeholder Label</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="placeholder@email.com"
                      className="w-full rounded-2xl border border-navy-blue/10 bg-white px-5 py-3.5 text-sm text-navy-blue placeholder:text-navy-blue/30 focus:outline-none focus:ring-2 focus:ring-mint-400 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs uppercase tracking-widest text-navy-blue/50 font-semibold mb-2">Placeholder Label</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+00 000 000 0000"
                    className="w-full rounded-2xl border border-navy-blue/10 bg-white px-5 py-3.5 text-sm text-navy-blue placeholder:text-navy-blue/30 focus:outline-none focus:ring-2 focus:ring-mint-400 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-xs uppercase tracking-widest text-navy-blue/50 font-semibold mb-2">Placeholder Label</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Lorem ipsum dolor sit amet..."
                    className="w-full rounded-2xl border border-navy-blue/10 bg-white px-5 py-3.5 text-sm text-navy-blue placeholder:text-navy-blue/30 focus:outline-none focus:ring-2 focus:ring-mint-400 transition-all resize-none"
                  />
                </div>
                {status === 'error' && (
                  <p role="alert" className="text-xs text-red-500">Lorem ipsum dolor sit amet.</p>
                )}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-blue px-10 py-4 text-xs uppercase tracking-[0.2em] font-bold text-white transition-colors hover:bg-navy-blue/85 disabled:opacity-60"
                >
                  {status === 'loading' && <Loader2Icon className="h-4 w-4 animate-spin" />}
                  Placeholder Button
                </button>
              </form>
            )}
          </motion.div>

          {/* Map Placeholder — hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="hidden md:flex items-center"
          >
            <div className="w-full aspect-square rounded-[2.5rem] bg-white border-2 border-dashed border-navy-blue/15 flex flex-col items-center justify-center text-navy-blue/30 shadow-inner">
              <MapPinIcon className="h-16 w-16 mb-4" />
              <p className="text-sm font-medium uppercase tracking-widest">Placeholder Map</p>
              <p className="mt-2 text-xs">Lorem ipsum dolor sit amet</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <div className="pt-8 pb-16">
        <Faq />
      </div>
    </>
  );
}
