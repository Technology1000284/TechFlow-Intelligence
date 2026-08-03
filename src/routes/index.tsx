import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const partners = [
  {
    name: "PopAI",
    description: "AI productivity & document intelligence",
  },
  {
    name: "MetaBox",
    description: "Website creation & no-code solutions",
  },
  {
    name: "Macrosoft Store",
    description: "Software solutions & digital tools",
  },
  {
    name: "FutureBleep Technology",
    description: "Emerging technology & future innovation",
  },
  {
    name: "Domain Infrastructure Partner",
    description: "Domains & website infrastructure",
  },
];

const valueProps = [
  {
    title: "Personalized AI Recommendations",
    description:
      "Our AI engine analyzes your specific goals, budget, and experience level to deliver technology recommendations tailored precisely to your needs — not generic lists.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
      </svg>
    ),
  },
  {
    title: "Expert Technology Matching",
    description:
      "Our intelligence layer understands the technology landscape across categories — from AI tools to infrastructure to no-code platforms — so you don't have to.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: "Trusted Partner Solutions",
    description:
      "Every recommendation connects you to vetted technology partners. We evaluate quality, pricing, and fit — so you get solutions that work, not just affiliate links.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Continuous Intelligence",
    description:
      "Technology evolves fast. Our platform continuously updates with new tools, categories, and insights so your recommendations stay current and relevant.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
      </svg>
    ),
  },
];

const steps = [
  {
    step: "01",
    title: "Describe Your Needs",
    description:
      "Tell us what you're looking for — your goals, your budget, your experience level. No technical jargon required.",
  },
  {
    step: "02",
    title: "AI Analyzes & Matches",
    description:
      "Our intelligence engine processes your requirements against a curated technology landscape to find the best-fit solutions.",
  },
  {
    step: "03",
    title: "Get Your Recommendations",
    description:
      "Receive clear, reasoned technology recommendations with transparent explanations of why each tool fits your needs.",
  },
];

const navLinks = [
  { label: "Tools", href: "/tools" },
  { label: "Solutions", href: "/solutions" },
  { label: "Partners", href: "#partners" },
];

/* -------------------------------------------------------------------------- */
/*  Components                                                                */
/* -------------------------------------------------------------------------- */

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

function NavBar() {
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
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

function Home() {
  return (
    <div className="min-h-dvh">
      <NavBar />

      {/* ================================================================== */}
      {/* 1. Hero                                                             */}
      {/* ================================================================== */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 lg:pt-40">
        {/* Background glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
          <div className="absolute bottom-0 left-0 h-[400px] w-[500px] -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-500/10 blur-[100px]" />
          <div className="absolute right-0 top-1/4 h-[400px] w-[500px] translate-x-1/3 rounded-full bg-brand-800/15 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
              </span>
              AI-Powered Technology Decision Engine
            </div>

            {/* Headline */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Transform Technology Confusion Into{" "}
              <span className="gradient-text">Confident Decisions</span>
            </h1>

            {/* Subheadline */}
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400 sm:text-xl">
              Discover, evaluate, and adopt the right technology solutions through
              AI-powered recommendations — personalized to your goals, budget, and
              experience level.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href="/tools/ai-finder"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/40 sm:w-auto"
              >
                Try the AI Tool Finder
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="/solutions"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-3.5 text-base font-semibold text-gray-300 transition-all hover:border-white/30 hover:text-white sm:w-auto"
              >
                Explore Solutions
              </a>
            </div>

            {/* Trust signal */}
            <p className="mt-8 text-sm text-gray-500">
              Intelligent recommendations • Trusted partners • No guesswork
            </p>
          </div>
        </div>

        {/* Decorative gradient bar */}
        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent sm:mt-20 lg:mt-24" />
      </section>

      {/* ================================================================== */}
      {/* 2. What is TechFlow Intelligence                                    */}
      {/* ================================================================== */}
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              Intelligence Layer
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              More Than Recommendations —{" "}
              <span className="gradient-text">Intelligent Guidance</span>
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              We're not a store. We're your technology advisor — helping you navigate
              the complex tech landscape with clarity and confidence.
            </p>
          </div>

          {/* Value props grid */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map((prop) => (
              <div
                key={prop.title}
                className="glass-card group p-6 transition-all hover:border-brand-500/30 hover:bg-surface-700/60 sm:p-8"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400 transition-colors group-hover:bg-brand-500/25 group-hover:text-brand-300">
                  {prop.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {prop.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3. How It Works                                                     */}
      {/* ================================================================== */}
      <section className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
        {/* Subtle bg accent */}
        <div className="absolute inset-0 -z-10 bg-surface-800/50" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              How It Works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Three Steps to{" "}
              <span className="gradient-text">Smarter Decisions</span>
            </h2>
          </div>

          {/* Steps */}
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.step} className="relative text-center">
                {/* Connector line (desktop) */}
                {i < steps.length - 1 && (
                  <div className="absolute left-[calc(50%+4rem)] top-12 hidden h-px w-[calc(100%-8rem)] bg-gradient-to-r from-brand-500/40 to-transparent lg:block" />
                )}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/15 text-2xl font-black text-brand-400">
                  {s.step}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. Featured Tools Preview                                           */}
      {/* ================================================================== */}
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="glass-card overflow-hidden p-8 sm:p-12">
              <div className="text-center">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/25">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                  </svg>
                </div>
                <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
                  AI Tool Finder
                </h2>
                <p className="mt-3 text-gray-400">
                  Find the perfect AI tool for your needs. Describe what you're
                  looking for and get an intelligent, personalized recommendation
                  with clear reasoning.
                </p>
                <div className="mt-6 flex items-center justify-center gap-3 text-sm text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <svg className="h-4 w-4 text-brand-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    Personalized matching
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <svg className="h-4 w-4 text-brand-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    Clear reasoning
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <svg className="h-4 w-4 text-brand-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                    Free to use
                  </span>
                </div>
                <a
                  href="/tools/ai-finder"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/35"
                >
                  Try it now
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. Trusted Partners                                                 */}
      {/* ================================================================== */}
      <section id="partners" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
        <div className="absolute inset-0 -z-10 bg-surface-800/50" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              Solution Partners
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Our Technology Partners
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              We work with leading technology providers to bring you vetted,
              high-quality solutions across every category.
            </p>
          </div>

          {/* Partner cards */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="glass-card flex flex-col items-center justify-center p-6 text-center transition-all hover:border-brand-500/25 hover:bg-surface-700/60 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-700 text-lg font-bold text-brand-400">
                  {partner.name.charAt(0)}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-white">
                  {partner.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                  {partner.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. CTA Section                                                      */}
      {/* ================================================================== */}
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card relative overflow-hidden p-8 sm:p-12 lg:p-16">
            {/* Background glow */}
            <div className="absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full bg-brand-600/15 blur-[80px]" />

            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Make Smarter{" "}
                <span className="gradient-text">Technology Decisions?</span>
              </h2>
              <p className="mt-4 text-lg text-gray-400">
                Join thousands who are already using TechFlow Intelligence to navigate
                the technology landscape with confidence.
              </p>

              {/* Email capture form */}
              <form
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-white/10 bg-surface-700/80 px-5 py-3 text-sm text-white placeholder:text-gray-500 focus:border-brand-500/50 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
                <button
                  type="submit"
                  className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/35"
                >
                  Get Started
                </button>
              </form>
              <p className="mt-3 text-xs text-gray-600">
                No spam. We'll notify you when new tools and features launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7. Footer                                                           */}
      {/* ================================================================== */}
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
              <a href="/solutions" className="text-gray-500 transition-colors hover:text-gray-300">
                Solutions
              </a>
              <a href="#partners" className="text-gray-500 transition-colors hover:text-gray-300">
                Partners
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
    </div>
  );
}
