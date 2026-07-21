# Soumya Sindhu — Product Portfolio

A production-ready Next.js 15 portfolio for product management, AI product, technical product and product strategy opportunities.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Contact form

Create a Resend API key and set the values documented in `.env.example`. `CONTACT_FROM_EMAIL` must use a domain verified in Resend for production. The endpoint validates required fields, limits message length, uses a hidden honeypot, and sends replies to the submitted email.

## Deploy

Import the repository into Vercel, add the environment variables, and deploy. The included `vercel.json` identifies the project as Next.js and uses `.next` as its build output. Also set `NEXT_PUBLIC_SITE_URL` to the production origin so sitemap and canonical social metadata use the correct URL.

## Content

Portfolio facts are grounded in the supplied resume. Replace `public/soumya-sindhu-resume.txt` with the approved PDF and update the download link when the final designed resume is available.
