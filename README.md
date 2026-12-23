# Dipanshi Verma — Portfolio V2

A redesigned Next.js portfolio using the original repository's dependency versions. No external font requests, animation library imports or new dependencies are required by the redesigned UI.

## Run locally

Use Node.js 22 (Next.js 16 requires Node.js 20.9 or newer).

```sh
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

Open http://localhost:3000. Review the homepage, all project filters, case study routes, mobile navigation, resume and inquiry form.

## Content and design

- `data/portfolio.ts`: services, professional case studies, personal projects, skills and contact links.
- `app/page.tsx`: homepage sections.
- `components/PortfolioUI.tsx`: navigation, project filtering, diagrams and inquiry form.
- `app/work/[slug]/page.tsx`: individual static case study routes.
- `app/globals.css`: responsive design tokens and styles.
- `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`: SEO metadata.

Professional case studies are anonymized by default. Confirm permission before adding client names, screenshots or logos. Illustrations are conceptual workflows, not screenshots. Review the case study wording against your own contributions. Real estate is a proposed service, not a completed project. The original resume is retained; replace `public/resume.pdf` with your latest version before publishing. No employment dates have been invented.

The inquiry form prepares an email via the visitor's mail application; it does not send or store submissions. For server-side lead capture, integrate a verified email provider and add spam protection and privacy information. No credentials are needed for the current implementation.

## Deploy safely

Create a branch `portfolio-v2` in your existing local Git clone, then copy the contents of this archive into it. Remove the obsolete `sections/` directory and old components (only `components/PortfolioUI.tsx` is needed), and remove the old `postcss.config.js` to avoid conflicting PostCSS configurations. Review `git status`, run the checks above, commit and push the branch. Review the Vercel preview before merging into your production branch. Do not overwrite your `.git` directory.

## Validation status

The source was syntax-checked with the available TypeScript compiler API. Dependency installation was blocked in the authoring environment, so the Next.js build, full type check, lint and browser interaction tests must be run locally before production deployment. No GitHub commits or Vercel deployments were made.
