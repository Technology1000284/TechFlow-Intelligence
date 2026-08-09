import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteNav } from "~/components/layout";

export const Route = createFileRoute("/tools/")({ component: ToolsIndex });

const comingSoon = [
  { title: "Startup Stack Builder", text: "Build a right-sized technology stack for your next venture, from launch to scale." },
  { title: "Software Comparison Engine", text: "Compare the tools that matter side by side, with practical trade-offs made clear." },
  { title: "Technology Cost Calculator", text: "Understand the real monthly cost of your stack before you commit." },
];

function ToolsIndex() {
  return (
    <div className="min-h-dvh bg-surface-900">
      <SiteNav />
      <main className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">The toolkit</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Better technology decisions, <span className="gradient-text">one tool at a time.</span></h1>
          <p className="mt-6 text-lg leading-8 text-gray-400">Start with an intelligent recommendation built around your goals, budget, and experience. More decision tools are on the way.</p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <a href="/tools/ai-finder" className="group glass-card border-brand-500/40 p-8 transition hover:-translate-y-1 hover:border-brand-400/70 lg:col-span-1">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300"><span className="text-2xl">✦</span></div>
            <h2 className="mt-7 text-2xl font-bold text-white">AI Tool Finder</h2>
            <p className="mt-3 leading-7 text-gray-400">Describe what you want to accomplish and get a curated shortlist of tools with clear reasoning behind every match.</p>
            <span className="mt-7 inline-flex items-center gap-2 font-semibold text-brand-300">Find your tools <span aria-hidden>→</span></span>
          </a>
          {comingSoon.map((tool) => (
            <div key={tool.title} className="glass-card p-8 opacity-80">
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-500">Coming soon</span>
              <h2 className="mt-7 text-2xl font-bold text-white">{tool.title}</h2>
              <p className="mt-3 leading-7 text-gray-400">{tool.text}</p>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
