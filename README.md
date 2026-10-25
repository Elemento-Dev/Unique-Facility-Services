# Unique Facility Solutions Website

Marketing site for Unique Facility Solutions, an end of lease and commercial cleaning business in Adelaide, SA.

## Tech Stack

- React 18 + TypeScript, built with Vite
- Tailwind CSS
- Framer Motion
- React Router (Home, About Us, Contact Us, 404)

## Getting Started

Requires Node.js 20 or later.

```bash
cd unique-react
npm install
npm run dev       # local dev server
npm run build     # production build to unique-react/dist
npm run preview   # serve the production build locally
npm run lint
```

## Contact Form

Enquiries are sent with [EmailJS](https://www.emailjs.com) (`src/lib/sendEnquiry.ts`).

### EmailJS setup

1. **Email Services** → add a service (e.g. Gmail or Outlook) connected to the inbox that should receive enquiries. Copy the **Service ID**.
2. **Email Templates** → create a template. Copy the **Template ID**. Suggested settings:
   - **To Email:** `ish@uniquefs.com.au`
   - **Reply To:** `{{reply_to}}` (so hitting reply goes straight to the customer)
   - **Subject:** `{{subject}}`
   - **Content:**
     ```
     Name: {{from_name}}
     Email: {{from_email}}
     Phone: {{phone}}

     {{message}}
     ```
3. **Account → General** → copy the **Public Key**.
4. **Account → Security** → add the live domain (e.g. `uniquefs.com.au`) to the allowed domains so the key can't be used from other sites.

### Environment variables

| Variable | Where to find it |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | Email Services |
| `VITE_EMAILJS_TEMPLATE_ID` | Email Templates |
| `VITE_EMAILJS_PUBLIC_KEY` | Account → General |

For local testing, copy `unique-react/.env.example` to `unique-react/.env.local` and fill it in. For production, add the same variables in the hosting provider's environment settings, then rebuild. Vite bakes them in at build time. These values are designed to be public; the allowed-domains setting is what protects them.

If any variable is missing, the form falls back to opening the visitor's email app with the enquiry pre-filled.

## Deployment

The site is a single-page app, so every path must serve `index.html`:

- Netlify / Cloudflare Pages: handled by `public/_redirects`
- Vercel: handled by `vercel.json` (set the project root to `unique-react`)
- Other hosts: add an equivalent rewrite rule

`public/robots.txt`, `public/sitemap.xml` and the Open Graph tags in `index.html` assume the domain `https://uniquefs.com.au`. Update them if the site is served elsewhere.

## License

Developed for a private client. All rights reserved to ElementoDev.
