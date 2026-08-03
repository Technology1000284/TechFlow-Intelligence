import type { Partner } from "~/lib/partners";
import { partnerHref } from "~/lib/partners";
import { SiteFooter, SiteNav } from "~/components/layout";

/* -------------------------------------------------------------------------- */
/*  Small presentational pieces                                                */
/* -------------------------------------------------------------------------- */

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-3 text-gray-400">{description}</p>}
    </div>
  );
}

const checkIcon = (
  <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

function ExternalLinkIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Partner profile page                                                       */
/* -------------------------------------------------------------------------- */

export function PartnerProfile({ partner }: { partner: Partner }) {
  return (
    <div className="min-h-dvh">
      <SiteNav />

      {/* ============================================================== */}
      {/* Hero                                                            */}
      {/* ============================================================== */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 lg:pt-36">
        {/* Background glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-[350px] w-[450px] translate-x-1/3 translate-y-1/3 rounded-full bg-cyan-500/10 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <a
            href="/partners"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeftIcon />
            Back to Partners
          </a>

          <div className="mt-8 text-center">
            {/* Category badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300 backdrop-blur-sm">
              {partner.category}
            </span>

            {/* Name + tile */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-xl font-black text-white shadow-lg shadow-brand-500/25">
                {partner.name.charAt(0)}
              </div>
              <h1 className="text-left text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {partner.name}
              </h1>
            </div>

            {/* Tagline */}
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
              {partner.tagline}
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={partner.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/40 sm:w-auto"
              >
                Visit Partner
                <ExternalLinkIcon />
              </a>
              <a
                href="/tools/ai-finder"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-3.5 text-base font-semibold text-gray-300 transition-all hover:border-white/30 hover:text-white sm:w-auto"
              >
                Not sure? Use the AI Tool Finder
              </a>
            </div>
          </div>
        </div>

        {/* Decorative gradient bar */}
        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent sm:mt-20" />
      </section>

      {/* ============================================================== */}
      {/* Overview                                                        */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
              Overview
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              What {partner.name} Offers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">
              {partner.overview}
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* Key features                                                    */}
      {/* ============================================================== */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 -z-10 bg-surface-800/50" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Key Features" title={`Why teams choose ${partner.name}`} />
          <div className="mt-12 grid gap-4">
            {partner.features.map((feature) => (
              <div
                key={feature}
                className="glass-card flex items-start gap-4 p-5 transition-all hover:border-brand-500/25 hover:bg-surface-700/60"
              >
                {checkIcon}
                <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* Best for + Pricing                                              */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Best for */}
            <div className="glass-card p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-brand-400">
                Best For
              </p>
              <h2 className="mt-2 text-xl font-bold text-white">
                Who It&apos;s Built For
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                {partner.bestFor}
              </p>
            </div>

            {/* Pricing */}
            <div className="glass-card p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-brand-400">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                </svg>
              </div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-brand-400">
                Pricing
              </p>
              <h2 className="mt-2 text-xl font-bold text-white">
                Flexible Plans
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                {partner.pricingNote}. Pricing and plan details are published on
                the partner&apos;s site.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* CTA                                                             */}
      {/* ============================================================== */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card relative overflow-hidden p-8 text-center sm:p-12">
            <div className="absolute -right-16 -top-16 h-[250px] w-[250px] rounded-full bg-brand-600/15 blur-[80px]" />
            <div className="relative">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Explore {partner.name} Today
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-gray-400">
                Ready to get started? Visit the partner site to explore{" "}
                {partner.name.toLowerCase()} and see current plans and pricing.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href={partner.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/40 sm:w-auto"
                >
                  Visit Partner
                  <ExternalLinkIcon />
                </a>
                <a
                  href="/partners"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-3.5 text-base font-semibold text-gray-300 transition-all hover:border-white/30 hover:text-white sm:w-auto"
                >
                  Browse All Partners
                </a>
              </div>
              <p className="mt-6 text-xs text-gray-600">
                TechFlow Intelligence is an independent recommendation platform.
                We may earn a commission when you purchase through partner links —
                this never affects our recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

/* Convenience export so routes can link back cleanly. */
export { partnerHref };
