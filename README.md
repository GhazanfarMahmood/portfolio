# Interactive 3D Developer Portfolio

Next.js 16 · TypeScript · React Three Fiber · Drei · Tailwind CSS v4 · Framer Motion

A dark-green, cinematic portfolio. Its hero is a floating metallic orb that breaks open into a glowing lime portal as you scroll. The camera then flies through it and into the portfolio content.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Requires Node 20+.

## Make it yours

**All content lives in `src/data/portfolio.ts`.** Search for `TODO`. You'll need to fill in:

- name, initials, email, location
- LinkedIn / Instagram / Facebook / Pinterest URLs
- project names, descriptions and live links (add `githubUrl` to a project only if you want a "Source" button)
- experience dates

**Projects** are grouped into four tabs: MERN Stack, React.js, WordPress and HTML · CSS · JS. The tab names live in `projectGroups`, and each project's `group` field sets its tab. The first project in a group is shown large. The tabs change every 5 seconds (`TAB_DURATION` in `Projects.tsx`), and a small underline fills while you wait. The rotation pauses while you hover the projects or move through them with the keyboard. Give every group the same number of projects so the page doesn't jump when the tab changes.

**Project preview modal:** resting the mouse on a project preview for 0.7 seconds, or clicking or tapping it, opens a modal that scrolls through the whole page automatically. Scrolling inside the modal hands control to the visitor. You don't need to record videos:

1. Open the live site at about 1440px wide.
2. Take a **full-page screenshot**. In Chrome: DevTools (F12) → Ctrl/Cmd+Shift+P → "Capture full size screenshot". In Firefox: right-click → "Take Screenshot" → "Save full page".
3. Save it as a JPG or WebP (under about 1.5 MB) in `public/projects/`. Then set `scrollShot: "/projects/inkwell-full.jpg"` on the project.

To show something moving, such as a live chat or drag and drop, you can set `video: "/projects/relay.mp4"` instead. Keep the clip short, muted and silent; it plays on a loop. Projects that have neither get a generated mock page.

To use real project screenshots, put an image in `public/projects/` and set `image: "/projects/your-shot.jpg"` on the project. Projects without an image get a generated mock UI preview.

## Structure

```
src/
├─ app/                  layout, page, global styles + theme tokens
├─ data/portfolio.ts     ← all editable content
├─ lib/sceneStore.ts     shared scroll/pointer state (DOM → WebGL, no re-renders)
├─ hooks/                active section, WebGL detection, media queries
├─ components/
│  ├─ three/             3D scene only (HeroScene, CoreObject, Particles, CameraRig, StaticOrb fallback)
│  ├─ sections/          Hero, About, Skills, Projects, Experience, Contact, Footer
│  └─ ui/                Navbar, Button, Reveal, SectionHeading, icons
```

## Loader, sand name and extras

- **Loader** (`components/ui/Loader.tsx`, `lib/loadStore.ts`): the loader covers the page until three things are ready: the web fonts, the window `load` event, and the 3D scene's first frame (or a check that confirms WebGL isn't available). It has a 7-second safety timeout. The hero and navigation entrance animations wait for it to finish.
- **Sand name** (`components/ui/SandName.tsx`): your name is drawn from about 10,000 grains on a 2D canvas.
  - The grains pour in and settle into the letters.
  - A gust of wind sweeps across the name every few seconds.
  - Loose grains drift over the letters.
  - Grains scatter away from the cursor, then settle back.
  - The real `<h1>` text stays in the page (invisible) for SEO and screen readers. To change the colours, edit `PALETTE`.
- **Extras:**
  - scroll progress bar
  - section titles that slide up into view
  - count-up stats
  - an endless tech marquee
  - 3D tilt on project previews
  - magnetic buttons with a shine sweep

## How the 3D works

- The hero section is tall (`250vh`) with a sticky full-screen viewport. Framer Motion's `useScroll` measures progress 0 → 1 and writes it into `sceneStore`. The scene reads that value inside `useFrame`, so scrolling never triggers React re-renders.
- Scroll phases are set in `CoreObject.tsx` and `CameraRig.tsx`:
  - the orb drifts to the centre
  - the shell opens and fades
  - the cage and rings expand into a portal
  - particles stream inward
  - the camera dollies in and passes through the core
  - a DOM overlay fades to the page background
- The 3D sequence finishes at 85% of the hero scroll. Meanwhile, the About section is pulled up with a negative margin and has a soft gradient edge, so it rises over the portal. Content is always on screen, with no empty gap between the hero and About.
- The scene uses no custom shaders and no post-processing. Glows are additive sprites drawn from a canvas gradient, and reflections come from Drei `Lightformer`s, so there's no HDR download.
- GSAP isn't used. Framer Motion's scroll tracking was enough.

## Ambient background (sections after the hero)

`components/three/AmbientScene.tsx` uses the same look as the hero:
- green particles that drift upward and shift with scrolling for depth
- a glowing wireframe shape for each section: a geodesic cage for About, a knot for Skills, an octahedron for Projects, interlocking rings for Experience and a globe for Contact
- shapes cross-fade as you scroll and follow the mouse slightly

It's a single fixed canvas that fades in as the hero ends. It only renders while the hero's own scene is off screen, so only one 3D scene runs at a time. To move or recolour the shapes, edit `SHAPES`.

## Performance and accessibility

- `HeroScene` is loaded with `next/dynamic({ ssr: false })` and mounts once the browser is idle. Until then, a CSS orb shows.
- The render loop pauses (`frameloop="never"`) when the hero is off screen. DPR is capped, and mobile gets fewer particles.
- `prefers-reduced-motion` turns off auto-rotation, bobbing, pointer parallax and CSS animations.
- If WebGL isn't available, the CSS `StaticOrb` fallback is used permanently.
- Includes a skip link, focus-visible rings, labelled navigation and an accessible mobile menu dialog.

## Contact form

The form validates input, then opens the visitor's email app with the message pre-filled, so no backend is needed. To send messages from the server instead (for example with Resend):

1. Add `src/app/api/contact/route.ts`.
2. POST the form fields to it from `onSubmit` in `Contact.tsx`.

## Deploy

Push to GitHub and import the repo into Vercel. No environment variables are needed.
