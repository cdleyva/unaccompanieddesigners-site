# Unaccompanied Designers

Lovable build prompt — Unaccompanied Designers studio site

Paste everything below the line into Lovable as your build prompt. Notes for you (not for Lovable) are in the two short sections at the very bottom of this file: "What you'll need to set up" and "After it builds."

Project: Unaccompanied Designers — public studio website

Build a clean, simple, public marketing website for an app studio called Unaccompanied Designers (an LLC that makes mobile apps). The site's jobs are: (1) present the studio as a real, public-facing business, (2) show the studio's apps as tiles that link to each app's own page, (3) host legal pages (privacy policy, terms) at public, non-login URLs, and (4) include a hidden, login-gated entry point for a future internal admin console.

Top priority: simplicity and clarity. The owner is new to app development. Favor a clean, uncluttered, beginner-friendly layout with obvious navigation over anything clever or dense. When in doubt, make it simpler.

1. Tech & structure

React + Vite + Tailwind CSS + shadcn/ui (Lovable defaults).

Everything is a static public site with no backend and no database, EXCEPT the single hidden /admin route, which uses Supabase Auth for login (details in section 8). Do not add any database, tables, or data-fetching anywhere on the public pages.

Config-driven products. Define all apps in one config file, src/config/products.ts (content given in section 3). Every place that shows apps — the home page tiles, the product detail pages, and the footer — must read from this config. Adding a new app later must be possible by adding one entry to this config and nothing else.

Also create src/config/studio.ts for studio-wide info (name, tagline, contact email, social links, copyright) so text isn't hardcoded across components.

Fully responsive (looks good on phone and desktop). Meet WCAG AA color contrast.

2. Brand & visual direction

The studio has its own neutral, modern identity (do not copy any individual app's colors — the apps are distinct brands under this parent).

Feel: calm, confident, minimal. Lots of whitespace. A small studio that clearly cares about craft.

Palette:

Page background: #FAFAF8 (soft off-white)

Surface / cards: #FFFFFF

Primary text: #1A1A1A

Secondary text: #5A5A5A

Accent (buttons, links, highlights): #3A5A78 (muted slate blue)

Accent hover: #2C4660

Borders / dividers: #E6E4DF

Type: Inter (or a clean system sans-serif). Generous line-height. Sentence case for headings, not ALL CAPS. Headings should not be heavier than semibold.

Components: rounded corners (roughly 12px), soft subtle shadows, no heavy gradients, no busy background patterns.

Support light mode only for v1 (skip dark mode to keep it simple).

3. Products config (src/config/products.ts)

Create this config with the three apps below. Each product tile and product page reads from here. Use placeholder image paths and placeholder store links (marked clearly) — I'll replace them.

export const products = [
  {
    id: "rooted-and-remedied",
    name: "Rooted & Remedied",
    category: "Health & Wellness",
    tagline: "Natural remedies and herbal wellness, organized.",
    description:
      "Rooted & Remedied helps you build and keep track of natural remedies — save favorites, manage a pantry of made remedies and on-hand ingredients, and organize everything into collections.",
    accentColor: "#6B7F5A", // sage green — used only as a small accent on this product's page
    logo: "/logos/rooted-and-remedied.png",      // PLACEHOLDER — replace with real logo
    screenshots: [
      "/screenshots/rr-1.png",                    // PLACEHOLDER
      "/screenshots/rr-2.png"                     // PLACEHOLDER
    ],
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/rooted-and-remedied/privacy",
      terms: "/products/rooted-and-remedied/terms"
    },
    status: "coming-soon" // controls a small badge; set to "live" when the app ships
  },
  {
    id: "emberwatch",
    name: "EmberWatch",
    category: "Personal Safety",
    tagline: "Personal safety check-ins that reach the people who matter.",
    description:
      "EmberWatch is a personal safety and wellness check-in app. Schedule check-ins, share status with trusted contacts, and trigger emergency alerts. Higher tiers can escalate to emergency services.",
    accentColor: "#B55400", // ember orange — small accent only
    logo: "/logos/emberwatch.png",               // PLACEHOLDER
    screenshots: [
      "/screenshots/ew-1.png",                    // PLACEHOLDER
      "/screenshots/ew-2.png"                     // PLACEHOLDER
    ],
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/emberwatch/privacy",
      terms: "/products/emberwatch/terms",
      // EmberWatch needs two extra legal pages — see section 7
      emergencyDisclaimer: "/products/emberwatch/emergency-disclaimer",
      deleteAccount: "/products/emberwatch/delete-account"
    },
    status: "coming-soon"
  },
  {
    id: "cornerstone",
    name: "Cornerstone",
    category: "Education",
    tagline: "Homeschool management, from curriculum to compliance.",
    description:
      "Cornerstone helps homeschooling families plan curriculum, track schedules and attendance, stay on top of state compliance, and connect with tutors and evaluators — all in one place.",
    accentColor: "#2455A4", // indigo — small accent only
    logo: "/logos/cornerstone.png",              // PLACEHOLDER
    screenshots: [
      "/screenshots/cs-1.png",                    // PLACEHOLDER
      "/screenshots/cs-2.png"                     // PLACEHOLDER
    ],
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/cornerstone/privacy",
      terms: "/products/cornerstone/terms"
    },
    status: "coming-soon"
  }
];


If a store URL is still a placeholder, the store badge should render as a disabled/greyed "Coming soon" state rather than a broken link.

4. Pages & routing

Public routes (no login):

/ — Home

/products/:id — Product detail page (one template, driven by the config)

/about — About the studio

/contact — Contact

/privacy — Studio-level privacy policy (placeholder)

/terms — Studio-level terms (placeholder)

/products/:id/privacy, /products/:id/terms — per-app legal pages (placeholders)

/products/emberwatch/emergency-disclaimer and /products/emberwatch/delete-account — EmberWatch-only extra legal pages (placeholders)

Hidden route (login-gated, not linked from any public navigation):

/admin — Admin console entry point (section 8)

Every public page shares a common layout: a slim top navigation bar and a footer. The /admin area does not use this public layout — it has its own minimal shell.

5. Home page

Keep it to a few clear sections, top to bottom:

Top nav: studio wordmark "Unaccompanied Designers" on the left; links on the right — Apps, About, Contact. No login link (the admin entry is hidden). Sticky, minimal.

Hero: studio name, a one-line tagline (from studio.ts, e.g. "An independent studio building thoughtful mobile apps."), and a short supporting sentence. One primary button that scrolls to the apps section. Clean, lots of whitespace, no stock-photo clutter.

Apps section (the tiles): a heading like "Our apps," then a responsive grid of product tiles, one per entry in the products config. Each tile shows: the app logo, name, category label, one-line tagline, and a small status badge ("Coming soon" / "Live"). The whole tile is clickable and links to /products/:id. On desktop show a 3-across grid; stack to 1-across on mobile. Subtle hover lift. This is the visual centerpiece — make it feel clean and inviting.

About strip (short): two or three sentences about the studio with a "Learn more" link to /about.

Footer: studio name + copyright, a column of app links (from config), and a column of legal links (studio Privacy, studio Terms, Contact). Keep it tidy.

6. Product detail page (/products/:id)

One reusable template that pulls the matching entry from the products config by id. If no match, show a friendly "App not found" state with a link home. Layout:

Back link to home / apps.

Header: logo, name, category, tagline. Use the product's accentColor sparingly (e.g. a thin top border or the store-badge tint) — keep the page mostly neutral.

Description paragraph.

Screenshot row (use the placeholder images; graceful empty state if none).

Store badges: "Download on the App Store" and "Get it on Google Play." Link to the config URLs; render greyed "Coming soon" if still placeholders.

A small legal footer specific to this app, linking to that app's privacy and terms (and, for EmberWatch, its emergency disclaimer and delete-account pages).

7. Legal pages

Create all legal pages as real, standalone HTML pages reachable without any login (important for App Store / Google Play review — they reject policies that are gated or PDF-only).

Each legal page: simple centered single-column readable text layout, a clear title, a "Last updated: [DATE PLACEHOLDER]" line, and clearly-marked placeholder body text: "PLACEHOLDER — replace with legal copy provided by counsel." Do not write actual legal terms.

Pages to create: studio /privacy, studio /terms; per-app privacy + terms for all three apps; plus EmberWatch's /products/emberwatch/emergency-disclaimer and /products/emberwatch/delete-account.

The EmberWatch delete-account page should include a clearly-labeled placeholder for a web-based account-deletion request flow (Google Play requires a web-reachable deletion path). For now, a placeholder heading + explanatory placeholder text + a disabled form stub is fine — note it needs to be wired up later.

8. Hidden admin entry point (/admin)

This is the seed of a future internal admin console. Build only the shell now:

/admin is not linked anywhere in public nav or footer. It's reachable only by typing the URL.

It uses Supabase Auth for login. Show a clean, minimal centered login screen (email + password) with the studio wordmark. This screen must not use the public site's nav/footer.

After successful login, show a placeholder dashboard shell: a left sidebar with a single "Overview" item and a top bar showing the logged-in email and a sign-out button. The main area shows a simple "Admin console — coming soon" placeholder. No data, no other modules yet.

Gate the dashboard: an unauthenticated visitor to /admin sees the login screen, never the dashboard.

Leave the Supabase connection as a clearly-labeled placeholder — I will connect my own Supabase project (see setup notes). If Supabase isn't connected yet, the login screen should still render (just non-functional) rather than crashing the site.

Keep this deliberately tiny. Its only job right now is to exist and be structured so I can grow it later.

9. Self-verification checklist (confirm before finishing)

[ ] All three apps render as tiles on the home page, read from src/config/products.ts.

[ ] Adding a 4th product would require editing only the config, not any component.

[ ] Each tile links to a working /products/:id page built from one shared template.

[ ] Studio and per-app legal pages all render at public URLs with no login required.

[ ] /admin is hidden from all public navigation and shows a login screen; the dashboard is unreachable without auth.

[ ] No database or data-fetching exists on any public page.

[ ] Site is responsive and meets WCAG AA contrast.

[ ] All placeholder logos, screenshots, store URLs, and legal text are clearly marked as placeholders.

What you'll need to set up (do this after it builds — this section is for you, not Lovable)

Logos & screenshots: replace the placeholder image paths (/logos/*, /screenshots/*) with real assets for each app.

Store links: once each app has an App Store / Google Play listing, paste the real URLs into products.ts and flip that product's status to "live".

Supabase for /admin: connect a Supabase project (use a separate one from your three apps — this is the future hub's own project) so the admin login works. Until then the login screen renders but won't sign anyone in.

Legal text: the legal pages are placeholders only. For EmberWatch especially (a safety app that handles emergencies and sensitive data), the actual privacy policy, terms, and emergency disclaimer should come from counsel before you submit to the stores.

Custom domain: point unaccompanieddesigners.com at the Lovable site. This is the public URL you can give Apple/Google.

After it builds

This public site is the front door you show Apple/Google and where your legal pages live. The hidden /admin shell is where the centralized admin console grows next — one login-gated section on the same domain, filled in app by app.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://unaccompanied-web.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5fbc6255-47c6-4b31-9076-4f2a8b958fe3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
