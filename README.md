# Everwell Behavioral Care — demonstration website

A multi-page marketing website for **Everwell Behavioral Care**, a *fictional* provider of Applied Behavior Analysis (ABA) therapy in Maryland. It was built to demonstrate premium healthcare web design and front-end engineering.

> **Demonstration only.** Everwell is not a real organization. Locations, team profiles, contact details and legal pages are clearly labelled placeholders. The contact form validates input but **does not send or store anything** (see [Contact form](#contact-form-demo-mode)).

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching) |
| UI | React 19, TypeScript (strict) |
| Styling | CSS Modules + one global stylesheet of design tokens (no Tailwind, no CSS-in-JS) |
| Motion | Framer Motion via `LazyMotion` + `domAnimation`, respects `prefers-reduced-motion` |
| Icons | Lucide React, plus custom SVG service icons and an original SVG logo |
| Forms | React Hook Form + Zod |
| Fonts | Fraunces (display) and DM Sans (body), self-hosted through `next/font` |

## Getting started

Requires Node.js 20.9 or later (developed on Node 22).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npx tsc --noEmit` | Standalone type check |

### Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL for metadata, Open Graph, `sitemap.xml` and `robots.txt`. Defaults to the non-resolvable placeholder `https://www.everwell-behavioral.example`. |

## Pages

| Route | Contents |
| --- | --- |
| `/` | Hero, trust introduction, services, four-step approach timeline, family support, why Everwell, location explorer, careers, FAQs, final CTA |
| `/about` | Story, mission, values, care philosophy, placeholder team profiles |
| `/services` | Jump links plus a detailed, anchor-linked section for each of the six services, family collaboration, FAQs |
| `/approach` | Family-centered and individualized care, assessment and planning, the collaboration circle, progress communication |
| `/locations` | Care settings, filterable illustrative service hubs on an abstract map, areas served |
| `/careers` | Why work with us, RBT and BCBA role overviews, other roles. No vacancies, salaries or benefits are listed. |
| `/contact` | Enquiry paths (families, availability, careers), placeholder contact details, validated demo form |
| `/privacy`, `/terms` | Placeholder legal pages (`noindex`) |

Generated routes: `/sitemap.xml`, `/robots.txt`, `/opengraph-image` (the branded share image) and `/icon.svg`.

## Project structure

```
src/
  app/                  Routes, layout, metadata routes, global CSS tokens
  components/
    layout/             Header (sticky + mobile menu), Footer, MotionProvider
    sections/
      home/             Homepage-only sections
      shared/           PageHero, SplitFeature, FeatureGrid, ApproachTimeline,
                        LocationsExplorer, FaqSection, CtaBand, LegalPage, ServiceCard
      about/ services/ approach/ careers/
    contact/            ContactExperience, ContactForm, FormField
    ui/                 Button, Section, SectionHeading, Reveal, Accordion, Logo,
                        ServiceIcon, IconList, DemoNotice
  data/                 All copy and content (services, FAQs, locations, people, images)
  hooks/                useScrolled, useBodyScrollLock
  lib/                  Metadata helpers, contact schema and submission, animation helper
  styles/               Shared CSS modules (above-the-fold entrance animations)
  types/                Shared TypeScript types
```

Copy lives in `src/data`, so most content changes need no component edits. Pages are Server Components. Client Components are used only for interactivity: the header, motion wrappers, the accordion, the location explorer and the contact form.

## Design system

The tokens are in `src/app/globals.css`:

- **Palette:** deep navy `#172B3A`, sage `#9BAF9A`, warm ivory `#F8F6F0`, muted coral `#E9A18E` and dark text `#27343B`. Text-safe variants (`--sage-700`, `--coral-700`, `--text-muted`) meet WCAG AA on light backgrounds. The brand's muted grey `#6F7B7E` measures about 4.0:1 on ivory, so it is kept for large or decorative text only.
- **Type:** fluid `clamp()` scale. Fraunces sets the editorial headings, with italic accents. DM Sans sets body copy.
- **Surfaces:** a subtle SVG paper grain on ivory, organic blob and arch image masks, soft layered shadows and restrained corner radii.

## Accessibility

- Skip link, semantic landmarks and one `h1` per page with an ordered heading hierarchy
- Visible `:focus-visible` styles, with a coral ring on dark surfaces
- Mobile menu: `aria-expanded`/`aria-controls`, focus trap, Escape to close (focus returns to the toggle), background scroll lock
- Accordion: native buttons inside headings, `aria-expanded`/`aria-controls`, labelled regions, and closed panels made `inert`
- Form: real `<label>`s, `aria-invalid` and `aria-describedby` on hints and errors, an error summary, focus sent to the first invalid field and then to the result message
- Reduced motion: CSS animations are neutralised. Framer Motion drops transforms (`reducedMotion="user"`), and clip-path reveals become instant.
- Hero entrance animations are pure CSS, so the headline and LCP image never wait for JavaScript

## SEO

- Unique title and description for every page, plus canonical URLs, Open Graph and Twitter cards (`src/lib/metadata.ts`)
- `metadataBase` comes from `NEXT_PUBLIC_SITE_URL`
- XML sitemap, robots.txt and a generated 1200×630 Open Graph image
- **Structured data:** a minimal `Organization` record (name, URL, logo, description). It deliberately leaves out addresses, phone numbers, reviews, ratings and credentials, because none of these exist for a fictional brand.

## Contact form (demo mode)

`src/lib/contact.ts` holds the Zod schema and `submitEnquiry()`. In this build, `submitEnquiry()` waits briefly and then returns `{ status: "demo" }`. **Nothing is transmitted, emailed or stored.** The UI tells the visitor plainly that their message was not sent.

The form is for **general enquiries only**:

- It has no fields for diagnoses, medical history, insurance numbers or documents.
- A prominent notice asks visitors not to share health information, and states that the form is not designed for protected health information and is not HIPAA-compliant.
- Before submitting, visitors must confirm that they have not included medical, diagnostic or insurance information.

**To connect a real backend:** replace `submitEnquiry()` with a Server Action or Route Handler that forwards to an approved provider. First review privacy, consent, spam protection (for example, a CAPTCHA), data retention and any regulatory obligations. Do not route this form into a system that is not approved for the data it may receive.

## Imagery

Photos come from Unsplash (Unsplash License). They are self-hosted in `public/images` and registered in `src/data/images.ts`, so `next/image` can serve AVIF/WebP with blur placeholders. They do not depict real clients, staff or facilities. Replace them with licensed brand photography before any real use.

## Deploying to Vercel

The app runs on Vercel with zero configuration. Every route is prerendered as static content.

1. Push the repository to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New → Project** and import the repository. The framework preset is detected as **Next.js**; keep the default build command (`next build`) and output settings.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://www.your-domain.com`).
4. Deploy, then attach a custom domain if needed.

Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) are configured in `next.config.ts`, and the `X-Powered-By` header is disabled.

## Before any real launch

- [ ] Replace all placeholder content: contact details, locations, team, legal pages and social links
- [ ] Have clinical and legal teams review every claim and all copy
- [ ] Connect an approved, secure form backend (see above)
- [ ] Replace stock photography with licensed brand imagery
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
