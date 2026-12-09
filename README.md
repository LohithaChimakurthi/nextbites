# NextBites

A recipe discovery home page built with **Next.js** and **TypeScript**.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `app/data/recipes.ts` — shared `Recipe` type and recipe data.
- `app/components/RecipeCard.tsx` — reusable, typed recipe card.
- `app/layout.tsx` — shared site navigation and footer.
- `app/page.tsx` — home page that maps recipe data into a responsive grid.
- `app/globals.css` — responsive styling.

## Part 1

The home page displays six recipe cards from a single typed data source. The grid uses CSS Grid with responsive auto-fit columns, and every card is rendered with its stable recipe ID as the React key.