/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** EmailJS service ID (Email Services tab). */
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  /** EmailJS template ID (Email Templates tab). */
  readonly VITE_EMAILJS_TEMPLATE_ID?: string;
  /** EmailJS public key (Account > General). */
  readonly VITE_EMAILJS_PUBLIC_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
