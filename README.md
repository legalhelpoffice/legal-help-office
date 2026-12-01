# Legal Help Office — Next.js website

A responsive, black-and-white editorial website for **Legal Help Office / Advocate Himanshu Sampat**, based on the supplied 19-page HOME PAGE reference document.

## Included

- Next.js 14 + React 18 + TypeScript
- Responsive black/white/charcoal design system
- Motion-reveal sections with reduced-motion support
- Pages: Home, About, Practice Areas, Our Approach, Knowledge Centre, Blog (with individual article pages), Contact and Disclaimer
- Official WhatsApp floating action for **+91 8866444222** using the WhatsApp deep link and WhatsApp glyph
- Metadata, Open Graph, JSON-LD LegalService schema, `robots.txt` and XML sitemap including blog articles
- Responsive layouts and touch-friendly navigation for narrow phones, tablets, desktops and landscape screens; reduced-motion and keyboard-focus support
- Blog index and individual, statically generated article pages with per-article metadata
- Lazy-loaded, grayscale Google Maps embed on the Contact page using the supplied LEGAL HELP OFFICE pin (400 × 300 px)
- Contact form API route with optional Resend email delivery and WhatsApp fallback
- GitHub Actions workflow to run a production build on pushes and pull requests

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Publish to GitHub

Create an empty repository on GitHub, then from this project directory:

```bash
git init
git add .
git commit -m "Initial Legal Help Office website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/legal-help-office.git
git push -u origin main
```

The included `.github/workflows/ci.yml` runs a build when code is pushed. For automatic deployment, import the GitHub repository into Vercel (recommended for Next.js), connect the domain `legalhelpoffice.in`, and add the environment variables below.

## Google Maps location

The Contact page includes the exact Google Maps embed URL supplied for the LEGAL HELP OFFICE pin. The iframe uses the requested 400 × 300 dimensions and lazy loading.

## Contact form email delivery (optional)

The form API uses Resend when configured. Add these environment variables to `.env.local` and your hosting provider:

- `RESEND_API_KEY` — API key from Resend
- `CONTACT_TO` — inbox that should receive enquiries
- `CONTACT_FROM` — sender address verified with Resend
- `NEXT_PUBLIC_SITE_URL` — `https://legalhelpoffice.in`

Without Resend configuration, the form will open a pre-filled WhatsApp message as a fallback. The WhatsApp contact button works independently.

## Official logo

The header references the exact Google-hosted logo URL supplied in the brief. The build environment could not fetch and bundle that image, so it is loaded directly by the visitor's browser. For a self-hosted asset, download the original logo from the supplied URL, save it as `public/logo.png` (or `.jpg`), and change the `<img src>` in `components/Header.tsx` to `/logo.png`. This preserves the exact supplied logo rather than recreating it.

## Before going live

1. Confirm that the Google-hosted logo URL is publicly accessible; preferably self-host the original logo as described above.
2. Review every practice-area description and disclaimer with the advocate before publication. This implementation preserves the supplied source's substance; it is not a legal review.
3. Add verified professional contact details (email, office address, map location) only if the firm wants them published. None were invented here.
4. Configure Resend and test delivery, spam protection/rate limiting, and consent handling before accepting public submissions.
5. Verify the domain in Google Search Console and Bing Webmaster Tools; submit `/sitemap.xml`.
6. Review and expand the starter blog articles before launch; add an author, publication date, last-reviewed date and primary legal sources to substantive legal updates.
7. Have the site reviewed for compliance with applicable Bar Council of India rules and professional obligations before public launch.

## Notes on SEO / AEO / GEO

Technical foundations are included: semantic page structure, crawlable internal links, canonical metadata base, JSON-LD, sitemap, robots rules and clear local entity information. The same responsive URLs are served to mobile and desktop users; mobile SEO is supported by responsive design, semantic HTML, metadata and crawlable links. No website can guarantee a 100% SEO score, search ranking, AI citations, leads or outcomes. AEO/GEO visibility improves through accurate, useful, regularly reviewed content and consistent verified business information across trusted sources.
