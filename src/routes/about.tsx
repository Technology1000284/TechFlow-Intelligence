import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteNav } from "~/components/layout";

export const Route = createFileRoute("/about")({ component: About });

function About() {
  return <div className="min-h-dvh bg-surface-900"><SiteNav /><main className="mx-auto max-w-4xl px-4 pb-24 pt-32 sm:px-6 lg:px-8"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">About TechFlow</p><h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Technology is powerful. Choosing it shouldn’t be <span className="gradient-text">complicated.</span></h1><div className="mt-10 space-y-6 text-lg leading-8 text-gray-400"><p>TechFlow Intelligence exists to make technology decisions clearer. The modern landscape is full of capable products, but more options do not always create better outcomes. We help people move from an overwhelming search to a confident, well-matched choice.</p><p>Our product is an intelligence layer: you describe your goals, budget, experience, and use case, and we explain which solutions fit — and why. We are building for individuals, creators, developers, startups, and businesses that want practical guidance rather than generic lists or hype.</p><p>We believe useful recommendations should be transparent, current, and grounded in real constraints. Affiliate partnerships help support the platform, but the recommendation comes first. Our mission is to help more people discover, evaluate, and adopt the technology that moves their work forward.</p></div></main><SiteFooter /></div>;
}
