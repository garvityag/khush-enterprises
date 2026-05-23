# Khush Enterprises — Immersive Website

Premium, immersive marketing site for **Khush Enterprises** — Class&nbsp;'B'
Government Licensed Electrical Contractor, Udaipur (Est. 2006).

Built with **React 18 + Vite**, a **Three.js** (react-three-fiber) cinematic
hero, **GSAP + ScrollTrigger** scroll choreography, **Lenis** smooth scrolling,
and **Framer Motion** for component-level reveals.

## Getting started

```bash
npm install
npm run dev      # start the dev server (opens http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Tech stack

| Concern            | Library                                   |
| ------------------ | ----------------------------------------- |
| Framework / build  | React 18, Vite                            |
| 3D hero            | three, @react-three/fiber, @react-three/drei |
| Scroll animation   | gsap, @gsap/react, ScrollTrigger          |
| Smooth scroll      | lenis (synced to the GSAP ticker)         |
| Micro-interactions | framer-motion                             |
| Text reveal        | splitting                                 |
| Routing            | react-router-dom                          |

## Structure

```
src/
  components/
    layout/   Navbar, Footer
    home/     Hero (3D), StatsBar, ServicesOverview, ClientsStrip, WhyUs
    services/ ServicesPage
    about/    AboutPage
    clients/  ClientsPage
    contact/  ContactPage
    shared/   SectionReveal, GoldDivider, icons
  hooks/      useLenis, useScrollTrigger
  styles/     variables.css (design tokens), globals.css
  App.jsx     routes + layout
  main.jsx    entry
```

## Notes for the client

- **Client logos** — the Clients page and home strip use styled name plates.
  Search for `Official logos to be added` to drop in real artwork.
- **Team photos** — the About page uses initials avatars. Search for
  `Replace avatar with` to swap in real photos.
- **Google Maps** — the Contact page embeds the head-office location
  (72, Chhoti Brahmpuri, Udaipur). Replace the `iframe src` with a precise
  place embed once available.
- **Contact form** — currently a front-end prototype (no backend). Wire the
  `onSubmit` handler in `ContactPage.jsx` to an email service / API when ready.
- **No website URL** is referenced anywhere (domain not yet purchased).

## Theme

Light/dark mode toggles from the navbar and persists to `localStorage`
(`ke-theme`). All colors are CSS variables defined in `src/styles/variables.css`.
