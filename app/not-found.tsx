import Link from "next/link";

export default function NotFound() {
  return (
    <main className="state-page">
      <div className="state-mark" aria-hidden="true">?</div>
      <h1>Recipe not found</h1>
      <p>We couldn&apos;t find that recipe. It may have moved or the link may be incorrect.</p>
      <Link className="state-button" href="/">Back to all recipes</Link>
    </main>
  );
}
