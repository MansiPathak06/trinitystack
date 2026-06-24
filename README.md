# Three Engineers — Portfolio

Team freelance portfolio. Next.js 14 (App Router) + JSX (no TypeScript) + Tailwind + Three.js (React Three Fiber) + Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy

Easiest: push to GitHub, import the repo on [vercel.com](https://vercel.com), it deploys automatically (zero config needed).

---

## Where to edit your real info

| What | File |
|---|---|
| Your 3 names, roles, bios, GitHub/LinkedIn/email | `components/Team.jsx` — edit the `team` array at the top |
| Your real projects (RetailFlow, VizAssistance, Infinity Creations, etc.) | `components/Work.jsx` — edit the `projects` array |
| Headline / intro text | `components/Hero.jsx` |
| Tech stack groups | `components/Stack.jsx` — edit `stackGroups` |
| How you work with clients (4 steps) | `components/Process.jsx` — edit `steps` |
| Contact email + socials | `components/Contact.jsx` |
| Site title / meta description | `app/layout.jsx` |
| Colors / fonts | `tailwind.config.js` |

Sab jagah array ke top pe comment diya hai jahan se edit karna hai — bas apna data daal do, layout automatically handle ho jayega.

## 3D background

`components/HeroScene.jsx` has the floating wireframe shapes (icosahedron, octahedron, cube, torus, tetrahedron) + particle field. It's built with `@react-three/fiber`. To add/remove shapes, edit the `shapes` array inside `Scene()`. To change colors, edit the `color` field — current accent is `#5EEAD4` (teal), matches the rest of the site.

Performance note: it's already capped at `dpr={[1, 1.5]}` so it won't be heavy on low-end laptops. If you ever want it lighter still, drop `count` in `Particles` (currently 180).

## Notes

- Pure JSX, no `.tsx` anywhere, as requested.
- `next/font/google` needs internet access at build time to fetch Space Grotesk / Inter / JetBrains Mono — normal on any real machine or CI (Vercel etc).
- Tested: `npm run build` compiles clean and statically generates the page.
