import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteNav } from "~/components/layout";
import { partners, partnerHref } from "~/lib/partners";

export const Route = createFileRoute("/partners/")({
  head: () => ({
    meta: [
      { title: "Technology Partners | TechFlow Intelligence" },
      {
        name: "description",
        content:
          "Explore TechFlow Intelligence's trusted technology partners — AI productivity, no-code websites, digital tools, emerging tech, and web infrastructure solutions.",
      },
    ],
  }),
  component: PartnersIndex,
});

function ArrowRightIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

function PartnersIndex() {
  return (
    <div className="min-h-dvh">
      <SiteNav />

      {/* ============================================================== */}
      {/* Hero                                                            */}
      {/* ============================================================== */}
      <section className="relative overflow-hidden pt-24 sm:pt-32 lg:pt-40">
        {/* Background glow */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-[350px] w-[450px] translate-x-1/3 translate-y-1/3 rounded-full bg-cyan-500/10 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300 backdrop-blur-sm">
              Solution Partners
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Vetted Technology{" "}
              <span className="gradient-text">Partners</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400 sm:text-xl">
              Every solution below is evaluated for quality, pricing, and fit —
              so you get tools that work, not just affiliate links. Browse the
              catalog and open a profile to see what each partner offers.
            </p>
          </div>
        </div>

        {/* Decorative gradient bar */}
        <div className="mt-16 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent sm:mt-20 lg:mt-24" />
      </section>

      {/* ============================================================== */}
      {/* Partner cards                                                   */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <a
                key={partner.slug}
                href={partnerHref(partner.slug)}
                className="glass-card group flex flex-col p-6 transition-all hover:border-brand-500/30 hover:bg-surface-700/60 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-black text-white shadow-lg shadow-brand-500/20">
                    {partner.name.charAt(0)}
                  </div>
                  <span className="inline-flex items-center rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300">
                    {partner.category}
                  </span>
                </div>
                <h2 className="mt-5 text-lg font-bold text-white">
                  {partner.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">
                  {partner.tagline}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition-colors group-hover:text-brand-300">
                  View solution profile
                  <ArrowRightIcon />
                </span>
              </a>
            ))}

            {/* AI Tool Finder card to fill the grid */}
            <a
              href="/tools/ai-finder"
              className="glass-card group flex flex-col justify-between border-dashed p-6 transition-all hover:border-brand-500/30 hover:bg-surface-700/60 sm:p-8"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-700 text-lg font-black text-brand-400">
                  AI
                </div>
                <h2 className="mt-5 text-lg font-bold text-white">
                  Not sure where to start?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  Describe your needs and the AI Tool Finder will recommend the
                  right solutions — including the partners above — with clear
                  reasoning.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition-colors group-hover:text-brand-300">
                Try the AI Tool Finder
                <ArrowRightIcon />
              </span>
            </a>
          </div>

          {/* Affiliate disclosure */}
          <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-relaxed text-gray-600">
            TechFlow Intelligence is an independent recommendation platform. Some
            partner links on this page are affiliate links — if you make a
            purchase through them, we may earn a commission at no extra cost to
            you. This never influences which partners we feature or how we
            describe them.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
