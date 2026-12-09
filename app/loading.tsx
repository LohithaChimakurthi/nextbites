export default function Loading() {
  return (
    <main className="state-page" aria-live="polite" aria-busy="true">
      <div className="state-mark" aria-hidden="true">✳</div>
      <h1>Loading something delicious…</h1>
      <p>Just a moment while we get the recipe ready.</p>
      <div className="loading-bar" />
    </main>
  );
}
