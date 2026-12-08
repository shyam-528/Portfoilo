# Shyam S - Portfolio

A 3D interactive portfolio built with React 18, TypeScript, Three.js, Tailwind CSS and Framer Motion.

**Live demo:** [shyam-528.github.io/Portfoilo](https://shyam-528.github.io/Portfoilo/)

Based on the open-source [reactjs18-3d-portfolio](https://github.com/ladunjexa/reactjs18-3d-portfolio) template by ladunjexa (MIT licensed).

## Highlights

- **3D hero** - a floating workstation scene rendered with react-three-fiber.
- **Interactive tech stack** - hovering or focusing a tech ball pops it, spins it and reveals its name.
- **Live GitHub stats** - repositories, stars, followers and top languages fetched from the GitHub API with animated counters.
- **Project showcase** - tilt cards for each project, each linking to its source.
- **3D contact section** - a rotating earth behind the contact form, plus a starfield.
- Scroll-reveal animations, reduced-motion support and a fully responsive layout.

## Tech stack

React 18 · TypeScript · Vite · Three.js (react-three-fiber, drei) · Tailwind CSS · Framer Motion · EmailJS

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - type-check and build for production
- `npm run preview` - preview the production build
- `npm run lint` - run ESLint
- `npm run ts:check` - run the TypeScript compiler

## Project structure

```
src/
  assets/       images, logos and 3D models
  components/   atoms, canvas scenes, layout and page sections
  constants/    personal content and configuration
  hoc/          SectionWrapper for scroll-reveal sections
  utils/        animation variants
public/         static 3D models and images
```

## Contact form

The contact form uses [EmailJS](https://www.emailjs.com/) when these environment
variables are set (create a `.env` file):

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_ACCESS_TOKEN=
```

Without them, the form falls back to opening your default mail client.

## Deployment

The site is deployed to GitHub Pages from the `gh-pages` branch:

```bash
npm run build
npx gh-pages -d dist
```

`vite.config.js` sets the production base path to `/Portfoilo/` to match the
GitHub Pages project URL. If you deploy elsewhere (Vercel, Netlify, a custom
domain), remove that `base` override.

## SEO

`index.html` includes Open Graph / Twitter meta tags and a JSON-LD Person schema.
After deploying, update the `og:image` and `twitter:image` values to the absolute
URL of `og-image.png` (most crawlers require an absolute URL).

## Content

All personal content lives in `src/constants/config.ts` and
`src/constants/index.ts` (projects, tech stack, education).

## Links

- GitHub: [shyam-528](https://github.com/shyam-528)
- Email: [shyam05028@gmail.com](mailto:shyam05028@gmail.com)
