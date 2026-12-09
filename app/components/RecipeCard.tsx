import Link from "next/link";
import type { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link href={`/recipe/${recipe.id}`} className="recipe-card-link" aria-label={`View recipe: ${recipe.title}`}>
      <article className="recipe-card">
        <div
          className="recipe-image"
          role="img"
          aria-label={recipe.title}
          style={{ backgroundImage: `url("${recipe.image}")` }}
        >
          <span className="category-pill">{recipe.category}</span>
        </div>
        <div className="recipe-content">
          <div className="recipe-meta">
            <span>{recipe.cuisine}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.minutes} min</span>
          </div>
          <h2>{recipe.title}</h2>
          <p>{recipe.description}</p>
          <div className="card-footer">
            <span className="difficulty"><span aria-hidden="true">●</span> {recipe.difficulty}</span>
            <span className="recipe-arrow" aria-hidden="true">↗</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
