import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites | Fresh Recipe Inspiration",
  description: "Discover easy, delicious recipes on NextBites. Search fresh ideas, explore ingredients, and follow simple cooking steps."
};

function NavBar() {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="NextBites home">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>next<span className="brand-accent">bites</span></span>
        </Link>
        <div className="nav-links">
          <Link className="nav-link active" href="/">Discover</Link>
          <Link className="nav-link" href="/#recipes">Recipes</Link>
          <Link className="nav-cta" href="/#recipes">Explore recipes <span aria-hidden="true">↗</span></Link>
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
            <Link className="brand footer-brand" href="/"><span className="brand-mark" aria-hidden="true">N</span><span>next<span className="brand-accent">bites</span></span></Link>
            <p>Good food. Good mood. Made with care.</p>
            <span>© 2026 NextBites</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
