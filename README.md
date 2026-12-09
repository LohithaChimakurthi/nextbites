# NextBites

A responsive recipe discovery site built with **Next.js 15**, **React**, and **TypeScript**.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- Search recipes by title or cuisine as you type.
- Open a dedicated dynamic page for each recipe.
- Browse ingredients and step-by-step cooking instructions.
- Helpful loading, not-found, and error-recovery screens.
- Responsive layout and meaningful page metadata.

## GitHub Pages deployment

The project uses a static export and deploys through the workflow at `.github/workflows/deploy.yml`.

- Build command: `npm run build`
- Static output directory: `out`
- GitHub Pages URL: https://lohithachimakurthi.github.io/nextbites/

The repository's Pages setting must use **GitHub Actions** as its build and deployment source.

## Project structure

- `app/data/recipes.ts` — shared Recipe type, sample data, and `getRecipe(id)`.
- `app/components/RecipeCard.tsx` — reusable card linking to its detail route.
- `app/components/RecipeGrid.tsx` — client-side live search and result grid.
- `app/recipe/[id]/page.tsx` — statically generated, data-driven recipe detail pages.
- `app/loading.tsx`, `app/not-found.tsx`, `app/error.tsx` — graceful application states.
- `app/globals.css` — responsive styling.
- `next.config.mjs` — static export and GitHub Pages base path.
