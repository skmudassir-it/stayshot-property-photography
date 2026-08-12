# StayShot Property Photography

Professional Airbnb & vacation rental photography — listing photos, twilight shoots, virtual staging, 3D tours, drone aerials, styling guidance, and video walkthroughs.

## Stack

- Next.js 16 (App Router, TypeScript strict, Tailwind v4)
- shadcn v4 UI (Base UI primitives) + lucide-react + Font Awesome
- framer-motion, react-hook-form + zod, sonner, embla-carousel-react
- Images generated with FAL.ai (flux/dev) into `public/images/`

## Scripts

- `npm run dev` — local dev
- `npm run build` — production build
- `scripts/gen_images.py` — FAL.ai image generation pipeline
- `scripts/deploy.py` — Dokploy deploy lifecycle
- `scripts/verify.py` — post-deploy smoke checks

Deployed at https://stayshot-property-photography.amsitservices.com
