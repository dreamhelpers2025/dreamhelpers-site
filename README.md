# dreamhelpers-site

Static site for [dreamhelpers.org](https://dreamhelpers.org), built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com) and deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Then visit `http://localhost:4321/dreamhelpers-site/`.

## Production build

```bash
npm run build      # outputs to ./dist
npm run preview    # preview the production build locally
```

## Deployment

Pushes to `main` are auto-deployed to GitHub Pages via `.github/workflows/deploy.yml`.

The published URL is `https://dreamhelpers2025.github.io/dreamhelpers-site/`.

## Structure

```
src/
  components/   # Header, Footer
  layouts/      # BaseLayout (head, fonts, header/footer slots)
  pages/        # one .astro file per route
  styles/       # global Tailwind entry
public/         # static files copied verbatim into the build
```

## Replacing the contact form endpoint

`src/pages/contact.astro` posts to a placeholder Formspree URL. Replace the `action` attribute with a real endpoint (Formspree, Basin, Web3Forms, etc.) before going live.
