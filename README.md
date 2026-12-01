# Legal Help Office — Website

Premium black-and-white legal information website for Legal Help Office and Advocate Himanshu Sampat, Ahmedabad, Gujarat, India.

## Technology
- Next.js 14 / React 18 / TypeScript
- Framer Motion
- Static export for GitHub Pages
- Search metadata, sitemap, robots rules and structured data

## GitHub Pages deployment
This repository is configured to publish at:

https://legalhelpoffice.github.io/legal-help-office/

Every push to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`. The workflow installs dependencies, exports the static site to `out/`, and deploys it to GitHub Pages.

### One-time repository setting
In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Then open **Actions** and allow the deployment workflow to run if GitHub asks.

## Contact form
GitHub Pages is static hosting and cannot run a Next.js API route. The contact form therefore prepares the enquiry and opens WhatsApp at +91 88664 444 222. The visitor reviews and sends the message in WhatsApp; it is not silently transmitted by the website.

## Local development
Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Production static export:

```bash
npm run build
```

The generated website is written to `out/`.

## Important
The project URL is configured for the GitHub Pages project site. Connecting the custom domain `legalhelpoffice.in` later will require domain/DNS configuration and a corresponding site URL/base-path adjustment. Do not change DNS records until the Pages deployment is working.
