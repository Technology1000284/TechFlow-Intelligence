import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "TechFlow Intelligence — AI-Powered Technology Decision Engine",
      },
      {
        name: "description",
        content:
          "TechFlow Intelligence helps you discover, evaluate, and adopt the right technology solutions through AI-powered recommendations. Personalized technology matching for individuals, creators, developers, and businesses.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "TechFlow Intelligence — AI-Powered Technology Decision Engine" },
      {
        property: "og:description",
        content:
          "Discover, evaluate, and adopt the right technology solutions through AI-powered recommendations.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap",
      },
    ],
  }),
  notFoundComponent: () => (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-surface-900 px-6 text-white">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />
      <div className="relative text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-400">TechFlow Intelligence</p>
        <h1 className="mt-5 text-7xl font-black tracking-tight text-white sm:text-9xl">404</h1>
        <p className="mt-4 text-lg text-gray-400">That page seems to have taken a different route.</p>
        <a href="/" className="mt-8 inline-flex rounded-full bg-brand-500 px-6 py-3 font-semibold text-white transition hover:bg-brand-400 hover:shadow-lg hover:shadow-brand-500/25">
          Back to Home <span className="ml-2" aria-hidden>→</span>
        </a>
      </div>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="bg-surface-900 text-gray-100 antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}
