import { useState } from "react";

/* -------------------------------------------------------------------------- */
/*  Site-wide navigation                                                       */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { label: "Tools", href: "/tools" },
  { label: "Partners", href: "/partners" },
  { label: "Solutions", href: "/solutions" },
];

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-surface-900/95 backdrop-blur-md md:hidden">
      <div className="flex h-full flex-col items-center justify-center gap-8">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-gray-400 hover:text-white"
          aria-label="Close menu"
        >
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={onClose}
            className="text-2xl font-medium text-gray-300 transition-colors hover:text-white"
          >
            {link.label}
          </a>
        ))}
        <a
          href="/tools/ai-finder"
          onClick={onClose}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3 text-lg font-semibold text-white transition-all hover:bg-brand-400 hover:shadow-lg hover:shadow-brand-500/25"
        >
          Find Your Tools
        </a>
      </div>
    </div>
  );
}

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-surface-900/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <a href="/" className="flex items-center gap-2.5 text-lg font-bold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-black text-white">
              TF
            </span>
            <span className="hidden sm:inline">TechFlow Intelligence</span>
            <span className="sm:hidden">TechFlow</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-gray-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/tools/ai-finder"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-400 hover:shadow-lg hover:shadow-brand-500/25"
            >
              Find Your Tools
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(true)}
            className="text-gray-400 hover:text-white md:hidden"
            aria-label="Open menu"
          >
            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Site-wide footer                                                           */
/* -------------------------------------------------------------------------- */

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-black text-white">
              TF
            </span>
            <span className="text-sm font-semibold text-white">
              TechFlow Intelligence
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a href="/tools" className="text-gray-500 transition-colors hover:text-gray-300">
              Tools
            </a>
            <a href="/partners" className="text-gray-500 transition-colors hover:text-gray-300">
              Partners
            </a>
            <a href="/solutions" className="text-gray-500 transition-colors hover:text-gray-300">
              Solutions
            </a>
            <a href="/about" className="text-gray-500 transition-colors hover:text-gray-300">
              About
            </a>
            <a href="/privacy" className="text-gray-500 transition-colors hover:text-gray-300">
              Privacy
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-gray-600">
            &copy; 2026 TechFlow Intelligence. All rights reserved.
          </p>
        </div>

        {/* Tagline */}
        <p className="mt-8 text-center text-xs text-gray-600">
          AI-powered technology decision engine — helping you discover, evaluate,
          and adopt the right technology solutions.
        </p>
      </div>
    </footer>
  );
}
