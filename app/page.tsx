import { recipes } from "./data/recipes";
import RecipeCard from "./components/RecipeCard";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> YOUR DAILY DOSE OF DELICIOUS</span>
            <h1>Find your next<br /><span>favorite bite.</span></h1>
            <p>Simple ingredients, fresh inspiration, and recipes worth sharing. Let's make something wonderful.</p>
            <a className="hero-button" href="#recipes">Explore recipes <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art" aria-label="A delicious table of fresh food" role="img">
            <div className="hero-image-main" />
            <div className="hero-note"><span className="note-sparkle">✳</span><span><strong>Made for real life</strong><small>Easy ideas, big flavor</small></span></div>
            <div className="hero-sticker">FRESH<br />IDEAS<br /><span>✳</span></div>
          </div>
        </div>
        <div className="hero-bottom"><span>01 / COOK SOMETHING GOOD</span><span>SCROLL TO GET INSPIRED ↓</span></div>
      </section>

      <section className="recipes-section" id="recipes">
        <div className="section-heading">
          <div>
            <span className="eyebrow section-eyebrow">A LITTLE INSPIRATION</span>
            <h2>On the menu<span>.</span></h2>
          </div>
          <p>Fresh picks for every craving.<br />Pick one and make it yours.</p>
        </div>
        <div className="recipe-grid">
          {recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}
        </div>
      </section>
    </main>
  );
}