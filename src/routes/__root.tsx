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
    <div className="flex min-h-dvh items-center justify-center bg-surface-900 text-white">
      <div className="text-center">
        <h1 className="text-6xl font-black text-brand-400">404</h1>
        <p className="mt-4 text-lg text-gray-400">Page not found</p>
        <a href="/" className="mt-6 inline-block text-brand-400 hover:underline">
          Return home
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
