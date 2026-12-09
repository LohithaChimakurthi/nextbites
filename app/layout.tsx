import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites — Find your next favorite",
  description: "Fresh inspiration for what to cook next. Explore easy, delicious recipes on NextBites."
};

function NavBar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="NextBites home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>next<span className="brand-accent">bites</span></span>
        </a>
        <div className="nav-links">
          <a className="nav-link active" href="/">Discover</a>
          <a className="nav-link" href="#recipes">Recipes</a>
          <a className="nav-cta" href="#recipes">Explore recipes <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
        <footer className="site-footer">
          <div className="footer-inner">
            <a className="brand footer-brand" href="/"><span className="brand-mark" aria-hidden="true">N</span><span>next<span className="brand-accent">bites</span></span></a>
            <p>Good food. Good mood. Made with care.</p>
            <span>© 2026 NextBites</span>
          </div>
        </footer>
      </body>
    </html>
  );
}