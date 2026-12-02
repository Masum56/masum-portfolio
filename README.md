# MASUM. — Personal Digital Portfolio

Personal portfolio website for **Md. Moshiur Rahaman Masum** (`MASUM.`), built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide React, and `next-themes`.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with Dark/Light CSS custom tokens
- **Animations:** Framer Motion (`MotionConfig reducedMotion="user"`)
- **Theming:** `next-themes` (persisted Dark/Light switcher)
- **Icons:** Lucide React
- **Contact Delivery:** Resend (`RESEND_API_KEY`) with server-side validation, sanitization, honeypot, and rate limiting
- **Analytics (Optional):** `@vercel/analytics` and Google Analytics 4 via environment variables

## Project Structure

```text
├── public/
│   ├── files/masum-cv.pdf          # Downloadable CV PDF
│   └── images/masum-profile.jpg    # Profile portrait photograph
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts    # Validated, rate-limited contact API
│   │   ├── projects/[slug]/page.tsx# Dynamic case study pages
│   │   ├── error.tsx               # Error boundary fallback
│   │   ├── globals.css             # Design tokens & theme variables
│   │   ├── icon.tsx                # Dynamic MASUM. favicon
│   │   ├── layout.tsx              # Fonts, metadata, JSON-LD Person schema
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── opengraph-image.tsx     # Dynamic Open Graph preview image
│   │   ├── page.tsx                # Main portfolio landing page
│   │   ├── robots.ts               # robots.txt route
│   │   └── sitemap.ts              # sitemap.xml route
│   ├── components/                 # Reusable UI & section components
│   └── data/
│       └── portfolio.ts            # Centralized editable content configuration
└── .env.example                    # Environment variable template
```

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example` and configure optional variables:

```bash
cp .env.example .env.local
```

3. Run the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
npm run start
```

## Editing Portfolio Content

All copy, skills, services, education entries, learning journey items, and project case studies live in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **Availability Badge:** Set `personalBrand.availability.show = true` when actively open for work.
- **Projects & Case Studies:** Update `projectsContent.items`, place screenshots in `public/images/projects/`, set `isPlaceholder: false`, and add your verified `liveUrl`, `githubUrl`, and `verifiedOutcome`.
- **Social Links:** Set `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_BEHANCE_URL`, or `NEXT_PUBLIC_X_URL` in `.env.local` (or Vercel Environment Variables).
- **CV PDF:** Replace `public/files/masum-cv.pdf` to update the downloadable CV across both the Hero and About sections.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Production URL for canonical links, Open Graph, `sitemap.xml`, and `robots.txt` |
| `RESEND_API_KEY` | Optional (for contact form) | Resend API key for live email delivery |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address in Resend (defaults to `Portfolio Contact <onboarding@resend.dev>`) |
| `CONTACT_TO_EMAIL` | Optional | Destination inbox (defaults to `masum4main@gmail.com`) |
| `NEXT_PUBLIC_GITHUB_URL` | Optional | Public GitHub profile URL |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | Public LinkedIn profile URL |
| `NEXT_PUBLIC_BEHANCE_URL` | Optional | Public Behance profile URL |
| `NEXT_PUBLIC_X_URL` | Optional | Public X (Twitter) profile URL |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional | Google Search Console verification token |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | Google Analytics 4 measurement ID (`G-...`) |
| `NEXT_PUBLIC_ENABLE_VERCEL_ANALYTICS` | Optional | Set to `true` on Vercel to enable Vercel Analytics |

## Deploying to GitHub & Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: MASUM personal portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Add environment variables in **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.vercel.app`)
   - `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (for the contact form)
   - Any optional social URLs or analytics tokens
5. Click **Deploy**. Every future `git push` to `main` triggers an automatic production deployment, and pull requests automatically generate preview deployments.

### 3. Configure a Custom Domain

1. In your Vercel project, go to **Settings → Domains**.
2. Enter your custom domain (e.g. `masum.dev` or `www.yourdomain.com`) and click **Add**.
3. Update your DNS provider with the `A` / `CNAME` records shown by Vercel.
4. Update `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables to your new HTTPS domain and redeploy so `sitemap.xml`, `robots.txt`, canonical links, and structured data reflect the custom domain.
