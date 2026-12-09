"use client";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="state-page">
      <div className="state-mark" aria-hidden="true">!</div>
      <h1>Something went wrong</h1>
      <p>We couldn't load this page right now. Please try again.</p>
      <button className="state-button" type="button" onClick={() => reset()}>Try again</button>
    </main>
  );
}
