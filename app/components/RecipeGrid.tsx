"use client";

import { useState } from "react";
import type { Recipe } from "../data/recipes";
import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");

  const filteredRecipes = recipes.filter((recipe) => {
    const search = query.trim().toLowerCase();
    return (
      recipe.title.toLowerCase().includes(search) ||
      recipe.cuisine.toLowerCase().includes(search)
    );
  });

  return (
    <div>
      <label className="search-label" htmlFor="recipe-search">Search by recipe or cuisine</label>
      <input
        id="recipe-search"
        className="recipe-search"
        type="search"
        placeholder="Try pasta, Indian, breakfast..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <p className="no-results" role="status">
          No recipes match “{query}”. Try another recipe name or cuisine.
        </p>
      )}
    </div>
  );
}
