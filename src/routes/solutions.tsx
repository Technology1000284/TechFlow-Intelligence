import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteNav } from "~/components/layout";

export const Route = createFileRoute("/solutions")({ component: Solutions });

const audiences = [
  ["Individuals", "Skip the endless tabs. Find practical tools that fit your budget, your workflow, and the way you actually work."],
  ["Creators", "Turn an idea into a repeatable production system with recommendations for writing, design, video, audio, and distribution."],
  ["Developers", "Move from prototype to production with a clearer view of the editors, APIs, platforms, and infrastructure worth considering."],
  ["Startups", "Build a focused stack without burning time or runway. Make confident choices now, while keeping room to grow later."],
  ["Businesses", "Help your team adopt technology with less guesswork, transparent trade-offs, and guidance grounded in the job to be done."],
];

function Solutions() {
  return <div className="min-h-dvh bg-surface-900"><SiteNav /><main className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8"><div className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">Built around your context</p><h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Technology advice that starts with <span className="gradient-text">your goal.</span></h1><p className="mt-6 text-lg leading-8 text-gray-400">The right answer depends on who you are, what you are building, and what constraints you face. TechFlow turns that context into a shortlist you can act on.</p></div><div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{audiences.map(([title, text], i) => <article key={title} className="glass-card p-7"><span className="text-sm font-bold text-brand-400">0{i + 1}</span><h2 className="mt-6 text-xl font-bold text-white">{title}</h2><p className="mt-3 leading-7 text-gray-400">{text}</p></article>)}</div><div className="mt-16 rounded-3xl border border-brand-500/20 bg-brand-500/10 p-8 text-center sm:p-12"><h2 className="text-2xl font-bold text-white sm:text-3xl">Not sure where to start?</h2><p className="mx-auto mt-3 max-w-xl text-gray-400">Tell the AI Tool Finder what you are trying to accomplish. It will help you turn a vague need into a clear next step.</p><a href="/tools/ai-finder" className="mt-7 inline-flex rounded-full bg-brand-500 px-6 py-3 font-semibold text-white transition hover:bg-brand-400">Try the AI Tool Finder →</a></div></main><SiteFooter /></div>;
}
