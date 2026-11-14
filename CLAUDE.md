# drshardpm.com: project rules

Website for Dr. Shar's Foot & Ankle: Dr. Sharaara Rahman, DPM, a podiatrist and foot & ankle surgeon in Glen Head, New York. The site markets her profile, her expertise, her care, and her membership practice. Membership is one important section, not the whole site.

The full brand rules and decisions live in the claude.ai Project "Dr Shars" (`claude/00-decisions.md`, `brand/brand-guide.md`, `website/brief.md`). If this file and the Project disagree, the Project's decisions log wins. Flag the conflict.

## Stack
- Astro static site. `npm install`, `npm run dev`, `npm run build` (output in `dist/`).
- Pages in `src/pages/`, shared header and footer in `src/components/`, one stylesheet in `src/styles/global.css`.
- Practice facts (phone, email, address, hours, nav) live in `src/data/site.js`. Change them there, nowhere else.
- **Preview on GitHub Pages:** https://zahid-x.github.io/drshardpm/artisan/ (not indexed by search engines). To update it: on this branch run `npm run build:pages`, then copy `dist/` into the `artisan/` folder on `main` and push `main`. Never touch the old site files at the root of `main`.
- Planned hosting: Vercel, with drshardpm.com's DNS at Namecheap. The old single-page site is in the `legacy` branch, and `main` still serves it on GitHub Pages until this branch replaces it.

## Design: Artisan
- Immersive full-width photography, warm paper (#F6F1EB), ink (#332B24), terracotta panels (#AD512A), action color #A34820, rules #D7CEC3.
- EB Garamond for headings (italic in heroes), system sans-serif for labels and body.
- Restrained navigation, an unhurried editorial rhythm. It should look clearly artistic and upscale. Never let it drift into a generic clinic template.
- Avoid: decorative gradients, rounded feature-card grids, unnecessary motion, generic icons, piles of badges, vague marketing language.
- Logo: `public/brand/logo-white.png` (over photos) and `logo-ink.png` (on paper), both cropped so there's **no tagline**. A new logo is being explored, so keep logo use in `Header.astro` and `Footer.astro` only.
- **No tagline** anywhere for now.

## Layout rules
- Breakpoints: tablet ≤ 1024px, phone ≤ 700px, one media block each at the end of `global.css`. Edit the existing rule instead of stacking overrides.
- Nothing under 13px. Every tap target at least 44px.
- Phones get a fixed bottom bar (Request a visit / Call) and a full-screen menu.

## Content rules
- Write like a person: plain, warm, specific. Avoid: elevated, seamless, personalized, exclusive, on call, unlimited, covers everything, guaranteed results.
- Say "limited enrollment," never a member number. Never promise after-hours or 24/7 access to Private members; only Black has it.
- Never invent credentials, bio details, services, outcomes, testimonials or copy in Dr. Shar's voice. Use a visible placeholder: `<span class="placeholder">[What's needed]</span>`.
- Stock photos keep an "Illustrative photo" note until they're replaced with real photography.
- Required disclaimers stay word for word (footer): membership is not health insurance; services by Sharaara Rahman Podiatry P.C.; in an emergency call 911.
- The request form collects contact details only, with **no medical details**, until a HIPAA-ready form service with a signed BAA is connected. Right now it opens the visitor's email app.

## Before every push
- `npm run build` passes.
- Look at every changed page at 1440, 768, 390 and 320px wide. No horizontal scroll.

## Still to confirm (placeholders on the site)
- Credentials on the About page (carried over from the practice deck)
- Hero quote and an approach paragraph in Dr. Shar's words
- Office street address, hours, parking, insurance and payment policy
- Full list of conditions and procedures, and hospital and surgical affiliations
- Real portrait and practice photography
- Membership prices (hidden for now: "Fees discussed at your consultation")
- A form service to replace the email fallback
