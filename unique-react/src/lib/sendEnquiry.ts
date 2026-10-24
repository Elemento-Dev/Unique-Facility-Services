import emailjs from '@emailjs/browser';

export const CONTACT_EMAIL = 'ish@uniquefs.com.au';
export const CONTACT_PHONE = '+61 487 469 468';

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const isEmailJsConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

/**
 * Sends the enquiry through EmailJS. Template variables available in the
 * EmailJS dashboard: {{from_name}}, {{from_email}}, {{reply_to}}, {{phone}},
 * {{message}}, {{subject}}.
 */
export async function sendEnquiry(enquiry: Enquiry) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) throw new Error('EmailJS is not configured');

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      subject: `Quote request from ${enquiry.name}`,
      from_name: enquiry.name,
      from_email: enquiry.email,
      reply_to: enquiry.email,
      phone: enquiry.phone || 'Not provided',
      message: enquiry.message,
    },
    {
      publicKey: PUBLIC_KEY,
      // Rate-limit repeat submissions from the same browser (one per 10s)
      limitRate: { id: 'contact-form', throttle: 10000 },
    },
  );
}

/** Fallback when EmailJS isn't configured: open the visitor's email app pre-filled. */
export function openMailClient(enquiry: Enquiry) {
  const body = `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone || '-'}\n\n${enquiry.message}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Quote request from ${enquiry.name}`,
  )}&body=${encodeURIComponent(body)}`;
}
