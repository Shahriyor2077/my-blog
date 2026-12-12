# Shahriyor Zaripov — engineering portfolio

A single-page React 19 / Vite portfolio, using the existing Tailwind 4 and Framer Motion stack. No new runtime dependencies were added for the redesign.

## Develop

Use Node.js 22.12+ (or compatible Node.js 20.19+).

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Content and architecture

- `src/data/personalData.js`: identity, social links, projects, experience, education, technologies, and process.
- `src/pages/LandingPage.jsx`: existing section composition and page metadata.
- `src/components/sections/`: hero, case studies, engineering explorer, about/experience, technology explorer, process, and contact.
- `src/components/NeuralCore.jsx`: Canvas 2D renderer with a shaded, rotating 3D trefoil surface. No WebGL dependency. Rendering is capped at 30fps with capped device pixel ratio, and stops while off-screen, paused, or in a hidden tab.
- `src/components/ui.jsx`: shared reveal, tilt, magnetic interaction, section heading, and Tashkent clock.
- `src/index.css`: design tokens and core section layouts.
- `src/styles/experience.css`: the orange/charcoal motion-led visual direction, sticky project panels, animated ticker, and responsive treatments.
- `src/components/MotionCursor.jsx`: a mouse-only cursor follower; disabled on small screens and for reduced motion.
- `public/`: existing WebP screenshots, résumé, social image, favicon, robots, and sitemap.

This repository uses JavaScript/JSX; it has no TypeScript compiler or typecheck script. ESLint and the Vite production build are the code checks.

## Contact behavior

The contact form prepares a `mailto:` draft with the selected topic and entered name, email, and project description. The visitor reviews and sends it in their own mail app. It does not claim that a message has been sent. Direct email, telephone, and Telegram links remain available.

No environment variables are required. The previous client-side Telegram token integration was removed: `VITE_` variables are public in Vite builds. Any bot token used in a previously deployed client bundle should be rotated before reuse. A future server-side contact endpoint must keep credentials on the server and include validation and abuse protection.

## Accessibility and motion

Native anchors preserve section URLs and browser navigation. Mobile navigation uses a native modal dialog for keyboard focus containment and Escape dismissal. The stack tabs support arrow keys, Home, and End. Case studies use native disclosure elements. The page includes a skip link, visible focus styles, image alternatives, and labeled form inputs with native validation.

Reduced-motion preferences disable transforms, reveals, animated backgrounds, and the neural animation. Pointer effects run only for mouse input. The navigation includes a global ambient-motion control that pauses the sculpture, floating project windows, ticker, and decorative CSS animations.

## Deployment

Build with `npm run build`, then serve `dist`. The existing Vercel configuration is retained. The canonical domain in `index.html`, `src/data/personalData.js`, `public/robots.txt`, and `public/sitemap.xml` is `https://shahriyorzaripov.uz/`; update all four when changing domains.

Project descriptions and employment history are based on the repository content. No invented client metrics or unavailable project source links were added.
