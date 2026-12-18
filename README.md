# Novis Energy — website

Marketing site for Novis Energy (Jabi, Abuja), rebuilt in Next.js (App Router, TypeScript). It replaces the earlier Flutter web build.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Node 20.9 or newer.

## What's in it

- **Home (`app/page.tsx`)**
  - Hero "day on clean power" ride: a pinned scroll that moves from dawn in Jabi to night in Lekki over seven photos, with a live clock, tags and a bar-reveal intro (`components/HeroRide.tsx`).
  - Proof stats.
  - 3D page-turn solutions gallery (`components/SolutionsGallery.tsx`).
  - Sticky process with a wipe between stages (`components/Process.tsx`).
  - Interactive 3D globe of Africa. You can drag it, flick it with momentum, and pick a place to spin to it (`components/EnergyGlobe.tsx`).
  - About and TRIBE values.
  - Fixed-photo band.
- **Solution pages (`app/[slug]/page.tsx`)**: one per sector, generated statically from `lib/content.ts`.
- **Services (`app/services/page.tsx`)**.

All copy and photo choices live in `lib/content.ts`.

Motion respects `prefers-reduced-motion`, and the translucent surfaces respect `prefers-reduced-transparency` and `prefers-contrast`.

## Deploying

This works on Vercel or Netlify with no extra config.

On Netlify, change the build settings from the old Flutter ones:

- Build command: `npm run build`
- Netlify's Next.js runtime handles the output.

## Images

Photos are from [Unsplash](https://unsplash.com) under the Unsplash License, which is free for commercial use. They load from `images.unsplash.com`. Each photographer is credited in the site footer under "Photo credits".

To swap a photo, change its `id` in `lib/content.ts`.
