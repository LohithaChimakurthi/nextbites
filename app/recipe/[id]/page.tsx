import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

type RecipePageProps = {
  params: Promise<{ id: string }>;
};

export default async function RecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="detail-page">
      <Link href="/" className="back-link">← Back to all recipes</Link>
      <div className="detail-hero">
        <div
          className="detail-image"
          role="img"
          aria-label={recipe.title}
          style={{ backgroundImage: `url("${recipe.image}")` }}
        />
        <div className="detail-intro">
          <span className="eyebrow section-eyebrow">{recipe.category}</span>
          <h1>{recipe.title}</h1>
          <p>{recipe.description}</p>
          <div className="detail-meta">
            <span>{recipe.cuisine}</span>
            <span>{recipe.minutes} min</span>
            <span>{recipe.difficulty}</span>
          </div>
        </div>
      </div>
      <div className="detail-columns">
        <section className="detail-panel">
          <span className="eyebrow section-eyebrow">WHAT YOU NEED</span>
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
        </section>
        <section className="detail-panel">
          <span className="eyebrow section-eyebrow">LET&apos;S GET COOKING</span>
          <h2>Steps</h2>
          <ol>
            {recipe.steps.map((step, index) => (
              <li key={`${recipe.id}-step-${index}`}>{step}</li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
