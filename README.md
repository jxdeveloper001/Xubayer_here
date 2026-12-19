# Xubayer.Here — Xubayer Ahmed

A premium personal developer portfolio for **Xubayer Ahmed** — self-taught Full-Stack Web Developer.

> Building Modern Digital Experiences Through Code.

Built with Next.js 16, TypeScript, Tailwind CSS v4 and Lucide icons. Fully static, no backend, no database.

## Sections

Hero, Projects carousel, About, Skills, Education, How Can I Help (services), Career Goals, Contact, Footer.

## Content

Everything editable lives in **`src/data/site.ts`** — personal info, skills, projects, education, services and career goals. Edit that one file to update the site.

- **Projects:** real public repositories from [github.com/devxubs](https://github.com/devxubs) only, with their own GitHub / README descriptions. Cards are code-drawn because no screenshots were supplied.
- **Photo:** his real GitHub avatar for now — replace `site.portrait` in `src/data/site.ts` with a portrait photograph when one is supplied. Never use stock/AI imagery of a person.
- **Contact:** GitHub only. No email or phone was supplied, so none is invented; add them in `src/data/site.ts` when available.
- **Testimonials:** none — the marquee section shows career goals instead of invented quotes.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static)
npm run start    # serve the production build
```

## Deploy

Push to GitHub, then import the repo into Vercel. No environment variables are needed — the site is fully static.
