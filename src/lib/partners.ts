/* -------------------------------------------------------------------------- */
/*  Partner data — single source of truth for all partner pages               */
/* -------------------------------------------------------------------------- */

export interface Partner {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  affiliateUrl: string;
  overview: string;
  features: string[];
  bestFor: string;
  pricingNote: string;
  /** Short descriptor used on index cards. */
  shortDescription: string;
}

export const partners: Partner[] = [
  {
    slug: "popai",
    name: "PopAI",
    category: "AI Productivity",
    tagline: "AI-powered document intelligence, research workflows, and business automation",
    affiliateUrl: "https://sheetspopaipro.sjv.io/qW0ZKN",
    overview:
      "PopAI is an AI productivity platform built for document-heavy work. It turns PDFs, office files, web pages, and research material into conversational, queryable knowledge — ask questions, summarize, translate, and extract insights in seconds. Beyond document intelligence, PopAI brings AI agents and automation to everyday business workflows, so repetitive document processing happens without manual effort.",
    features: [
      "Chat with your documents — upload PDFs, Word, PPT, and Excel files and ask questions in natural language",
      "Research workflows that search across documents and the web, returning cited, synthesized answers",
      "AI agents and business automation for repetitive document and data workflows",
      "Handles text, tables, charts, and images inside documents",
      "Team workspaces for sharing AI knowledge bases across your organization",
    ],
    bestFor:
      "Professionals, researchers, students, and teams whose work revolves around documents and research — plus operations-focused teams looking to automate document-heavy processes.",
    pricingNote: "See partner site for current pricing",
    shortDescription: "AI productivity & document intelligence",
  },
  {
    slug: "metabox",
    name: "MetaBox",
    category: "No-Code Websites",
    tagline: "Website creation platform — build business websites without code",
    affiliateUrl: "https://metabox.sjv.io/rE0OKy",
    overview:
      "MetaBox is a website creation platform that lets anyone build a professional business website without writing a line of code. With drag-and-drop editing, professionally designed templates, and built-in hosting, you can go from idea to live site in a single session. Forms, booking, and e-commerce essentials are included, so a small business can stand up its full web presence without hiring a developer.",
    features: [
      "Drag-and-drop website builder — no code or design skills required",
      "Professional templates for business sites, portfolios, and online stores",
      "Managed hosting and custom domain support included",
      "Business essentials built in: contact forms, booking, and e-commerce",
      "Every layout is mobile-responsive out of the box",
    ],
    bestFor:
      "Small business owners, freelancers, creators, and non-technical founders who need a polished, professional website quickly — without the cost of a custom build.",
    pricingNote: "See partner site for current pricing",
    shortDescription: "Website creation & no-code solutions",
  },
  {
    slug: "macrosoft-store",
    name: "Macrosoft Store",
    category: "Digital Tools",
    tagline: "Software solutions and digital productivity tools",
    affiliateUrl: "https://macrosoftstoresrl.pxf.io/enQg0X",
    overview:
      "Macrosoft Store provides software solutions and digital productivity tools for individuals and businesses. Its catalog covers licensed software and digital assets that help people work more efficiently — delivered digitally for instant access. Whether you're equipping yourself or your team, Macrosoft Store is a practical source for the tools that keep day-to-day work moving.",
    features: [
      "Curated catalog of software and digital productivity tools",
      "Licensing options suited to individuals and growing teams",
      "Instant digital delivery — no physical shipping or waiting",
      "Coverage across productivity, design, and business operations",
      "Catalog continually expands with new digital solutions",
    ],
    bestFor:
      "Individuals and small teams looking to equip themselves with practical, affordable software and digital tools without the friction of enterprise procurement.",
    pricingNote: "See partner site for current pricing",
    shortDescription: "Software solutions & digital tools",
  },
  {
    slug: "futurebleep",
    name: "FutureBleep Technology",
    category: "Emerging Tech",
    tagline: "Discover emerging technology and future innovation",
    affiliateUrl: "https://futurebleeptechnologylimited.pxf.io/5kqY9d",
    overview:
      "FutureBleep Technology is a destination for discovering emerging technology and future innovation. It tracks what's next across AI, connected devices, and adjacent fields — surfacing new tools, platforms, and ideas early. For anyone who needs to stay ahead of the curve, FutureBleep provides the signal on where technology is heading and what's worth paying attention to.",
    features: [
      "Coverage of emerging technologies and early-stage innovation",
      "Early visibility into new tools and platforms before they go mainstream",
      "Perspective on where AI and adjacent fields are headed",
      "Content built for forward-looking creators, founders, and developers",
      "A steady stream of what's next — not just what's already popular",
    ],
    bestFor:
      "Creators, founders, developers, and tech enthusiasts who want to stay ahead of technology trends and spot the next big platform early.",
    pricingNote: "See partner site for current pricing",
    shortDescription: "Emerging technology & future innovation",
  },
  {
    slug: "domain-infrastructure",
    name: "Domain Infrastructure Partner",
    category: "Web Infrastructure",
    tagline: "Domain registration, hosting, and online business setup",
    affiliateUrl: "https://domain.mno8.net/VOVnaa",
    overview:
      "Domain Infrastructure Partner provides the foundational web infrastructure an online business needs: domain registration, web hosting, and the supporting services to launch a web presence. From securing the right domain name to deploying a hosted website with the essentials in place, it's a single starting point for getting online.",
    features: [
      "Domain registration and management under one roof",
      "Web hosting packages suited to sites of every size",
      "Online business setup — domains, hosting, and launch essentials together",
      "Security fundamentals such as SSL certificates",
      "Email and business tools to complete your web presence",
    ],
    bestFor:
      "Founders and small businesses establishing their online presence for the first time — looking for domains, hosting, and setup support in one place.",
    pricingNote: "See partner site for current pricing",
    shortDescription: "Domains & website infrastructure",
  },
];

export function getPartner(slug: string): Partner | undefined {
  return partners.find((p) => p.slug === slug);
}

export function partnerHref(slug: string): string {
  return `/partners/${slug}`;
}
