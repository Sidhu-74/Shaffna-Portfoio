# Shaffna Mushtaq: QA portfolio

Static Astro site (TypeScript, GSAP, Lenis). Design reference: aladesign.cz.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # type-check, then build to dist/
npm run preview   # serve the build
```

Vercel detects Astro without configuration. After buying a domain, set `SITE_URL`
(for example `https://example.com`) so canonical and share-image URLs use it.

## Where things are

- `src/data/`: all copy. Layouts contain no facts.
- `src/components/Plate.astro`: the letterform artwork used where the reference has photographs.
- `src/scripts/motion.ts`: all animation. Off under `prefers-reduced-motion`.

## Hidden until confirmed

| Item | Publish it by editing |
| --- | --- |
| Conversion rate (value, period, denominator, source) | `conversionRate` in `src/data/site.ts` |
| Employer, official title, dates | `experience` in `src/data/info.ts` |
| Years of experience, phone number | Not in the code |
| Per-project gaps | `pending` lists in `src/data/projects.ts` (never rendered) |

## Differences from the reference

- Its fonts are commercial. Closest open fonts are used: Inter Tight (Helvetica Now Display),
  Roboto Mono (Helvetica Monospaced), Roboto Serif at a condensed light setting
  matched to the original's measured line width (PP Editorial New).
- The blurred monochrome WebGL gradient canvas (`#gradient-canvas`) behind its dark
  sections is left out because `content.md` forbids gradients.
- The intro matches the reference's choreography and timing (~6s) on every homepage visit.
- The 4-link navigation stays visible on case-study pages (the reference replaces it
  with a single "Let's Talk" link) because this portfolio has separate Info, Approach,
  Index and Contact routes.
- Logo folds from `Shaffna Mushtaq` to `SM` (initials) rather than first-and-last
  character.
- Typography plates and the "Expected / Actual" split panel stand in for photography
  and video; project descriptors appear beside titles in the index per `content.md`.
