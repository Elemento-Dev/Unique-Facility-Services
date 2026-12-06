import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  CheckCircle2Icon,
  Loader2Icon,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  isEmailJsConfigured,
  openMailClient,
  sendEnquiry,
} from "../lib/sendEnquiry";
import { usePageTitle } from "../lib/usePageTitle";

type FormStatus = "idle" | "loading" | "success" | "mailto" | "invalid" | "error";

const PHONE_HREF = `tel:${CONTACT_PHONE.replace(/\s/g, "")}`;

const inputClass =
  "w-full rounded-2xl border border-navy-blue/10 bg-white px-5 py-3.5 text-base text-navy-blue placeholder:text-navy-blue/30 focus:outline-none focus:ring-2 focus:ring-primary-green/60 transition-all";
const labelClass =
  "block text-xs uppercase tracking-widest text-navy-blue/60 font-semibold mb-2";

const contactInfo = [
  {
    icon: PhoneIcon,
    title: "PHONE",
    value: CONTACT_PHONE,
    subtitle: "Call us anytime",
    href: PHONE_HREF,
  },
  {
    icon: MailIcon,
    title: "EMAIL",
    value: CONTACT_EMAIL,
    subtitle: "We'll reply within 24 hours",
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: MapPinIcon,
    title: "LOCATION",
    value: "Adelaide, SA",
    subtitle: "Servicing all surrounding suburbs",
  },
];

export function ContactPage() {
  usePageTitle(
    "Contact Us",
    "Get a free, no-obligation cleaning quote in Adelaide. Call +61 487 469 468 or send us a message.",
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "invalid" || status === "error") setStatus("idle");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const enquiry = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    };
    if (!enquiry.name || !enquiry.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
      setStatus("invalid");
      return;
    }

    if (!isEmailJsConfigured) {
      openMailClient(enquiry);
      setStatus("mailto");
      return;
    }

    setStatus("loading");
    try {
      await sendEnquiry(enquiry);
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error("Contact form failed to send", err);
      setStatus("error");
    }
  };

  return (
    <>
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden flex min-h-[60vh] items-center justify-center bg-navy-blue pt-20">
        <div className="absolute inset-0">
          <img
            src="/kitchen-clean.webp"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy-blue/90 via-navy-blue/75 to-navy-blue/60" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 px-4 text-center sm:px-5"
        >
          <p className="eyebrow mb-4 text-white/85">GET IN TOUCH</p>
          <h1 className="text-4xl font-light text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-7xl tracking-tight">
            Contact <span className="font-display italic font-bold">Us.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] sm:text-base">
            Have a question or need a quote? Reach out and our team will get
            back to you as soon as possible.
          </p>
        </motion.div>
      </section>

      {/* Contact Info Cards — Modern */}
      <section className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-16 -mt-16 relative z-10">
        <div className="grid gap-5 grid-cols-1 sm:grid-cols-3 mb-16 sm:mb-24">
          {contactInfo.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative rounded-[2rem] bg-white p-5 shadow-xl shadow-navy-blue/[0.08] border border-navy-blue/[0.06] overflow-hidden cursor-default sm:p-8"
            >
              {/* Subtle gradient accent top-right */}
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-gradient-to-br from-primary-green/20 to-light-mint/60 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:opacity-80" />

              {/* Icon */}
              <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-blue to-navy-blue/80 shadow-lg shadow-navy-blue/20">
                <item.icon className="h-6 w-6 text-primary-green" />
              </div>

              {/* Label */}
              <p className="text-xs sm:text-3xs font-bold uppercase tracking-[0.22em] text-navy-blue/40 mb-2">
                {item.title}
              </p>

              {/* Value */}
              {item.href ? (
                <a
                  href={item.href}
                  className="mb-2 block break-words py-3 text-base font-semibold leading-snug text-navy-blue transition-colors duration-300 group-hover:text-primary-green sm:text-lg"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mb-3 text-base font-semibold leading-snug text-navy-blue sm:text-lg">
                  {item.value}
                </p>
              )}

              {/* Divider */}
              <div className="h-px w-10 bg-primary-green/40 mb-3 transition-all duration-300 group-hover:w-20" />

              {/* Subtitle */}
              <p className="text-sm text-navy-blue/60">{item.subtitle}</p>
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
            <p className="eyebrow text-navy-blue/50 font-semibold tracking-widest">
              GET A FREE QUOTE
            </p>
            <h2 className="mt-4 text-3xl font-extralight text-navy-blue sm:text-4xl md:text-5xl tracking-tight leading-[1.1]">
              Send A{" "}
              <span className="font-display italic font-bold">Message.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-navy-blue/70 sm:text-base">
              Fill out the form below and we'll get back to you with a free
              quote, no obligation.
            </p>

            {status === "success" || status === "mailto" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                className="mt-10 rounded-3xl bg-light-mint p-6 text-center sm:p-10"
              >
                <CheckCircle2Icon className="mx-auto h-12 w-12 text-primary-green" />
                {status === "success" ? (
                  <>
                    <p className="mt-4 text-lg font-light text-navy-blue">
                      Thanks for reaching out.
                    </p>
                    <p className="mt-2 text-sm text-navy-blue/60">
                      We'll be in touch as soon as possible.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-lg font-light text-navy-blue">
                      Your email app should now be open.
                    </p>
                    <p className="mt-2 text-sm text-navy-blue/60">
                      Press send to get your enquiry to us. If nothing opened,
                      email{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-navy-blue underline">
                        {CONTACT_EMAIL}
                      </a>{" "}
                      or call{" "}
                      <a href={PHONE_HREF} className="font-semibold text-navy-blue underline">
                        {CONTACT_PHONE}
                      </a>
                      .
                    </p>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 min-h-[44px] text-xs font-bold uppercase tracking-[0.2em] text-navy-blue/70 underline-offset-4 hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@email.com"
                      className={inputClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    Phone Number <span className="normal-case tracking-normal font-normal text-navy-blue/40">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="04XX XXX XXX"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your property and what cleaning service you need..."
                    className={`${inputClass} min-h-[48px] resize-none`}
                  />
                </div>
                {status === "invalid" && (
                  <p role="alert" className="text-sm text-red-600">
                    Please enter your name, a valid email address, and a message.
                  </p>
                )}
                {status === "error" && (
                  <p role="alert" className="text-sm text-red-600">
                    Sorry, your message couldn't be sent. Please try again, or
                    call us on{" "}
                    <a href={PHONE_HREF} className="font-semibold underline">
                      {CONTACT_PHONE}
                    </a>
                    .
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy-blue px-8 py-4 text-xs sm:text-2xs uppercase tracking-[0.2em] font-bold text-white transition-colors hover:bg-navy-blue/85 disabled:opacity-60 sm:w-auto sm:px-10 sm:text-xs"
                >
                  {status === "loading" && (
                    <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
                  )}
                  {status === "loading" ? "SENDING..." : "SEND MESSAGE"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Service area map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-light-mint shadow-xl shadow-navy-blue/[0.08] md:aspect-square">
              <iframe
                title="Map of our Adelaide service area"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d449388.1617145062!2d138.2808307293059!3d-34.99975698513584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ab735c7c526b33f%3A0x4033654628ec640!2sAdelaide%20SA!5e1!3m2!1sen!2sau!4v1791641711471!5m2!1sen!2sau"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      {/* <div className="pt-8 pb-16">
        <Faq
          title={
            <>
              Frequently Asked{" "}
              <span className="font-display italic">Questions?</span>
            </>
          }
          description="Answers to common questions about our services, pricing, and process."
        />
      </div> */}
    </>
  );
}
