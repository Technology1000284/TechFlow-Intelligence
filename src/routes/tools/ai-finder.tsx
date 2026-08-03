import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback, useRef, useEffect } from "react";

export const Route = createFileRoute("/tools/ai-finder")({
  component: AiToolFinder,
});

/* -------------------------------------------------------------------------- */
/*  Tool Catalog (20 representative tools, embedded for fast client-side)      */
/* -------------------------------------------------------------------------- */

interface Tool {
  id: string;
  name: string;
  vendor: string;
  category: Category;
  bestUseCase: string;
  pricing: string;
  priceNumeric: number; // approximate monthly cost (0 = free tier available, -1 = API/usage-based)
  hasFreeTier: boolean;
  skillLevel: SkillLevel;
  valueProp: string;
  tags: string[];
}

type Category = "writing" | "coding" | "image" | "productivity" | "research" | "audio-video";
type SkillLevel = "beginner" | "intermediate" | "advanced";
type Confidence = "strong" | "good" | "consider";

const toolCatalog: Tool[] = [
  // ── AI Writing & Content ──────────────────────────────────────────────
  {
    id: "chatgpt",
    name: "ChatGPT",
    vendor: "OpenAI",
    category: "writing",
    bestUseCase: "General-purpose writing, brainstorming, drafting",
    pricing: "Free / $20/mo Plus / $200/mo Pro",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "The most versatile AI assistant — write, research, brainstorm, and analyze across every domain.",
    tags: ["writing", "brainstorming", "general", "chat", "assistant", "research", "drafting", "email"],
  },
  {
    id: "claude",
    name: "Claude",
    vendor: "Anthropic",
    category: "writing",
    bestUseCase: "Long-form writing, nuanced analysis, complex reasoning",
    pricing: "Free / $20/mo Pro / $25-30/user Team",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Deep reasoning and exceptional long-form writing with a focus on thoughtfulness and accuracy.",
    tags: ["writing", "analysis", "long-form", "reasoning", "research", "essay", "document"],
  },
  {
    id: "jasper",
    name: "Jasper",
    vendor: "Jasper",
    category: "writing",
    bestUseCase: "Marketing campaigns, brand-consistent content",
    pricing: "$49/mo Creator / $69/mo Pro / Business custom",
    priceNumeric: 49,
    hasFreeTier: false,
    skillLevel: "intermediate",
    valueProp: "Purpose-built for marketers — generate on-brand content across every channel with campaign-aware AI.",
    tags: ["marketing", "brand", "campaign", "copy", "social media", "business", "content marketing"],
  },
  {
    id: "grammarly",
    name: "Grammarly",
    vendor: "Grammarly",
    category: "writing",
    bestUseCase: "Writing improvement, tone, grammar, clarity",
    pricing: "Free / $12/mo Premium / $15/user Business",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "The gold standard for writing quality — catch errors, improve tone, and write with confidence everywhere.",
    tags: ["grammar", "editing", "tone", "proofreading", "clarity", "academic", "professional"],
  },
  {
    id: "rytr",
    name: "Rytr",
    vendor: "Rytr",
    category: "writing",
    bestUseCase: "Budget-friendly content for individuals and startups",
    pricing: "Free / $9/mo Unlimited / $29/mo Premium",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Affordable, no-frills AI writing that covers 40+ use cases at a fraction of the price.",
    tags: ["budget", "affordable", "content", "writing", "startup", "freelance", "blog"],
  },

  // ── AI Coding ─────────────────────────────────────────────────────────
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    vendor: "GitHub",
    category: "coding",
    bestUseCase: "In-IDE code completion and chat",
    pricing: "Free / $10/mo Individual / $19/user Business / $39/user Enterprise",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "intermediate",
    valueProp: "The industry-standard AI pair programmer — autocomplete, chat, and code review inside your IDE.",
    tags: ["code", "IDE", "autocomplete", "developer", "programming", "pair programming", "chat"],
  },
  {
    id: "cursor",
    name: "Cursor",
    vendor: "Cursor",
    category: "coding",
    bestUseCase: "AI-native code editor, full-app development",
    pricing: "Free (Hobby) / $20/mo Pro / $40/user Business",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "intermediate",
    valueProp: "The AI-first code editor — chat with your entire codebase and ship features dramatically faster.",
    tags: ["code", "editor", "IDE", "developer", "full-stack", "chat", "refactoring"],
  },
  {
    id: "replit",
    name: "Replit",
    vendor: "Replit",
    category: "coding",
    bestUseCase: "Browser-based coding, prototyping, learning",
    pricing: "Free / $25/mo Core / $40/mo Pro",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Code, deploy, and share apps instantly from your browser — no setup, just build.",
    tags: ["code", "browser", "learning", "prototype", "beginner", "deploy", "web app"],
  },
  {
    id: "v0",
    name: "v0",
    vendor: "Vercel",
    category: "coding",
    bestUseCase: "UI generation from text prompts",
    pricing: "Free / $20/mo Premium",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Describe a UI in plain English and get production-ready React/Tailwind code with live preview.",
    tags: ["UI", "frontend", "React", "design", "code generation", "Tailwind", "prototype"],
  },

  // ── AI Image & Design ─────────────────────────────────────────────────
  {
    id: "midjourney",
    name: "Midjourney",
    vendor: "Midjourney",
    category: "image",
    bestUseCase: "Artistic, high-quality image generation",
    pricing: "$10/mo Basic / $30/mo Standard / $60/mo Pro",
    priceNumeric: 10,
    hasFreeTier: false,
    skillLevel: "beginner",
    valueProp: "The most artistically stunning AI image generator — unmatched aesthetic quality for creative professionals.",
    tags: ["image", "art", "creative", "illustration", "concept art", "visual", "design"],
  },
  {
    id: "dalle",
    name: "DALL·E 3",
    vendor: "OpenAI",
    category: "image",
    bestUseCase: "Prompt-following, integrated in ChatGPT",
    pricing: "Included in ChatGPT Plus ($20/mo) / API pay-per-image",
    priceNumeric: 20,
    hasFreeTier: false,
    skillLevel: "beginner",
    valueProp: "Remarkable prompt understanding — describe exactly what you want and DALL·E 3 renders it faithfully.",
    tags: ["image", "generation", "prompt", "accurate", "illustration", "concept"],
  },
  {
    id: "canva-ai",
    name: "Canva AI",
    vendor: "Canva",
    category: "image",
    bestUseCase: "AI design for non-designers, social media graphics",
    pricing: "Free / $15/mo Pro / $30/mo Teams",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "AI-powered design for everyone — generate images, remove backgrounds, and create full designs in clicks.",
    tags: ["design", "social media", "graphic", "template", "beginner", "marketing", "brand"],
  },
  {
    id: "adobe-firefly",
    name: "Adobe Firefly",
    vendor: "Adobe",
    category: "image",
    bestUseCase: "Commercial-safe image generation, Adobe integration",
    pricing: "Free (limited) / Included in Creative Cloud ($60/mo)",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Commercially safe AI image generation trained on licensed content — seamlessly integrated into Photoshop.",
    tags: ["image", "commercial", "Photoshop", "design", "professional", "licensed", "safe"],
  },

  // ── AI Productivity ───────────────────────────────────────────────────
  {
    id: "notion-ai",
    name: "Notion AI",
    vendor: "Notion",
    category: "productivity",
    bestUseCase: "AI inside your knowledge base and project workspace",
    pricing: "$10/mo add-on (on any Notion plan)",
    priceNumeric: 10,
    hasFreeTier: false,
    skillLevel: "beginner",
    valueProp: "AI that lives where you work — write, summarize, and automate inside your Notion docs and databases.",
    tags: ["notes", "workspace", "docs", "knowledge base", "project management", "writing", "organization"],
  },
  {
    id: "zapier-ai",
    name: "Zapier AI",
    vendor: "Zapier",
    category: "productivity",
    bestUseCase: "Automate workflows across 7,000+ apps with AI",
    pricing: "Free / $20/mo Starter / $50/mo Professional",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "intermediate",
    valueProp: "Connect any app and add AI decision-making — build automated workflows that think.",
    tags: ["automation", "workflow", "integration", "apps", "no-code", "business", "productivity"],
  },
  {
    id: "otter",
    name: "Otter.ai",
    vendor: "Otter.ai",
    category: "productivity",
    bestUseCase: "Real-time meeting transcription and summaries",
    pricing: "Free / $17/mo Pro / $30/mo Business",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Never take meeting notes again — real-time transcription with AI summaries and action items.",
    tags: ["meetings", "transcription", "notes", "recording", "summaries", "voice"],
  },
  {
    id: "gamma",
    name: "Gamma",
    vendor: "Gamma",
    category: "productivity",
    bestUseCase: "AI presentations, docs, and websites",
    pricing: "Free / $10/mo Plus / $20/mo Pro",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Create beautiful presentations, documents, and mini-sites in minutes with AI layout and design.",
    tags: ["presentations", "slides", "documents", "design", "pitch deck", "reports"],
  },

  // ── AI Research ───────────────────────────────────────────────────────
  {
    id: "perplexity",
    name: "Perplexity",
    vendor: "Perplexity",
    category: "research",
    bestUseCase: "AI-powered web search with citations",
    pricing: "Free / $20/mo Pro",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Ask anything and get cited, real-time answers — like Google combined with a research assistant.",
    tags: ["search", "research", "citations", "web", "answers", "learning", "facts"],
  },
  {
    id: "elicit",
    name: "Elicit",
    vendor: "Elicit",
    category: "research",
    bestUseCase: "Academic literature review and paper analysis",
    pricing: "Free (basic) / $10/mo Plus / Custom for teams",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "intermediate",
    valueProp: "Find, summarize, and synthesize academic papers — extract claims, methodology, and findings at scale.",
    tags: ["academic", "papers", "literature", "research", "science", "studies", "review"],
  },

  // ── AI Audio & Video ──────────────────────────────────────────────────
  {
    id: "descript",
    name: "Descript",
    vendor: "Descript",
    category: "audio-video",
    bestUseCase: "Video and podcast editing via text",
    pricing: "Free / $24/mo Pro / $40/mo Business",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "Edit video and audio as easily as a document — cut, paste, and rearrange by editing the transcript.",
    tags: ["video", "podcast", "editing", "transcription", "audio", "content creation", "YouTube"],
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    vendor: "ElevenLabs",
    category: "audio-video",
    bestUseCase: "Ultra-realistic AI voice synthesis and cloning",
    pricing: "Free / $5/mo Starter / $22/mo Creator / $99/mo Pro",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "beginner",
    valueProp: "The most natural-sounding AI voices — generate narration, clone your voice, and dub content in 29 languages.",
    tags: ["voice", "speech", "narration", "audio", "cloning", "text-to-speech", "dubbing"],
  },
  {
    id: "runway",
    name: "Runway",
    vendor: "Runway",
    category: "audio-video",
    bestUseCase: "AI video generation, VFX, and editing",
    pricing: "Free / $15/mo Standard / $35/mo Pro / $95/mo Unlimited",
    priceNumeric: 0,
    hasFreeTier: true,
    skillLevel: "intermediate",
    valueProp: "Hollywood-grade AI video tools — generate, edit, and apply visual effects with generative AI.",
    tags: ["video", "VFX", "generation", "editing", "film", "visual effects", "creative"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Matching Engine                                                            */
/* -------------------------------------------------------------------------- */

interface ParsedInput {
  categories: Category[];
  budgetMax: number | null; // null = no limit / not specified
  budgetTier: "free" | "under-20" | "20-50" | "unlimited" | "unknown";
  skillLevel: SkillLevel | null;
  useCase: string;
  raw: string;
  ambiguous: boolean;
}

const categoryKeywords: Record<Category, string[]> = {
  writing: [
    "write", "writing", "draft", "blog", "copy", "content", "email", "story",
    "essay", "article", "newsletter", "edit", "grammar", "proofread", "tone",
    "text", "document", "social media post", "caption", "marketing copy",
    "sales copy", "seo", "post", "creative writing", "novel",
  ],
  coding: [
    "code", "coding", "build", "develop", "program", "debug", "deploy", "app",
    "software", "website", "web app", "frontend", "backend", "full-stack",
    "IDE", "editor", "script", "programming", "developer", "engineer",
    "ui", "component", "react", "javascript", "python",
  ],
  image: [
    "image", "design", "logo", "graphic", "photo", "art", "visual", "picture",
    "illustration", "icon", "branding", "banner", "poster", "flyer",
    "social media graphic", "instagram", "photoshop", "vector", "draw",
  ],
  productivity: [
    "automate", "schedule", "organize", "workflow", "notes", "meeting",
    "task", "project", "manage", "calendar", "presentation", "slide",
    "doc", "workspace", "collaborate", "team", "productivity",
    "transcribe", "transcription",
  ],
  research: [
    "research", "search", "find", "study", "learn", "paper", "citation",
    "analyze", "data", "literature", "academic", "science", "scientific",
    "evidence", "fact", "question", "answer", "knowledge",
  ],
  "audio-video": [
    "video", "audio", "voice", "music", "podcast", "sound", "edit media",
    "film", "song", "narration", "speech", "dub", "vfx", "animation",
    "youtube", "tiktok", "recording", "voiceover",
  ],
};

const skillKeywords: Record<SkillLevel, string[]> = {
  beginner: [
    "beginner", "new", "novice", "not technical", "no experience",
    "first time", "just starting", "learning", "easy",
    "simple", "non-technical", "newbie", "never used",
  ],
  intermediate: [
    "intermediate", "some experience", "comfortable", "familiar",
    "know my way around", "used before", "moderate",
  ],
  advanced: [
    "advanced", "expert", "professional", "developer", "engineer",
    "technical", "experienced", "power user",
    "deep", "complex", "enterprise",
  ],
};

function parseInput(input: string): ParsedInput {
  const lower = input.toLowerCase();
  const words = lower.split(/\s+/);

  // ── Category detection ─────────────────────────────────────────────────
  const categoryScores: Record<Category, number> = {
    writing: 0,
    coding: 0,
    image: 0,
    productivity: 0,
    research: 0,
    "audio-video": 0,
  };

  for (const [cat, keywords] of Object.entries(categoryKeywords)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        categoryScores[cat as Category] += kw.split(" ").length; // multi-word phrases get more weight
      }
    }
  }

  const maxScore = Math.max(...Object.values(categoryScores), 0);
  const categories: Category[] = maxScore > 0
    ? (Object.entries(categoryScores) as [Category, number][])
        .filter(([, score]) => score > 0)
        .sort(([, a], [, b]) => b - a)
        .map(([cat]) => cat)
    : [];

  const ambiguous = categories.length === 0 || categories.length > 2;

  // ── Budget detection ────────────────────────────────────────────────────
  let budgetMax: number | null = null;
  let budgetTier: ParsedInput["budgetTier"] = "unknown";

  // Check for explicit budget mentions
  const budgetPatterns = [
    { regex: /free|nothing|\$0|zero|no cost|no budget|just trying/i, tier: "free" as const },
    { regex: /under\s*\$?\s*20|cheap|affordable|low budget|tight budget|budget\s*(?:of\s*)?\$?\s*(?:[01]?\d)/i, tier: "under-20" as const },
    { regex: /\$?\s*(?:2[0-9]|3[0-9]|4[0-9]|50)\s*\/?\s*(?:month|mo|monthly)/i, tier: "20-50" as const },
    { regex: /unlimited|no limit|enterprise|team budget|no budget constraint|whatever it costs/i, tier: "unlimited" as const },
  ];

  for (const { regex, tier } of budgetPatterns) {
    if (regex.test(lower)) {
      budgetTier = tier;
      break;
    }
  }

  // Extract numeric budget: look for $X/mo or $X per month patterns
  const dollarMatch = lower.match(/\$\s*(\d+)\s*(?:\/|per\s*)?\s*(?:month|mo|monthly)?/i);
  if (dollarMatch) {
    budgetMax = parseInt(dollarMatch[1], 10);
    if (budgetMax <= 0) budgetTier = "free";
    else if (budgetMax < 20) budgetTier = "under-20";
    else if (budgetMax <= 50) budgetTier = "20-50";
    else budgetTier = "unlimited";
  }

  // ── Skill level detection ───────────────────────────────────────────────
  let skillLevel: SkillLevel | null = null;
  for (const [level, keywords] of Object.entries(skillKeywords)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        skillLevel = level as SkillLevel;
        break;
      }
    }
    if (skillLevel) break;
  }

  // ── Use case extraction ─────────────────────────────────────────────────
  // Grab the raw description, stripped of filler
  const useCase = input.trim();

  return { categories, budgetMax, budgetTier, skillLevel, useCase, raw: input, ambiguous };
}

function scoreTool(tool: Tool, parsed: ParsedInput): { score: number; reasons: string[] } {
  let score = 0;
  const reasons: string[] = [];

  // Category match (0-30 points)
  const catIdx = parsed.categories.indexOf(tool.category);
  if (catIdx === 0) {
    score += 30;
    reasons.push(`Matches your primary need (${categoryLabel(tool.category)})`);
  } else if (catIdx > 0) {
    score += 15;
    reasons.push(`Related to your interests (${categoryLabel(tool.category)})`);
  } else if (parsed.categories.length === 0) {
    // No category detected — check tag overlap
    const tagMatches = tool.tags.filter(tag =>
      parsed.raw.toLowerCase().includes(tag.toLowerCase())
    ).length;
    if (tagMatches > 0) {
      score += tagMatches * 5;
      reasons.push(`Relevant to keywords in your description`);
    }
  }

  // Budget fit (0-25 points)
  if (parsed.budgetTier === "unknown" || parsed.budgetTier === "unlimited") {
    score += 15;
  } else if (parsed.budgetTier === "free" && tool.hasFreeTier) {
    score += 25;
    reasons.push("Has a free tier — no cost to get started");
  } else if (parsed.budgetTier === "free" && !tool.hasFreeTier) {
    score -= 10;
  } else if (parsed.budgetTier === "under-20" && tool.priceNumeric <= 20) {
    score += 25;
    reasons.push(`Fits your budget at ${tool.pricing.split("/")[0].trim()}`);
  } else if (parsed.budgetTier === "20-50" && tool.priceNumeric <= 50) {
    score += 25;
    reasons.push(`Within your budget range`);
  } else if (parsed.budgetTier === "under-20" && tool.priceNumeric > 20) {
    score -= 5;
  } else if (parsed.budgetTier === "20-50" && tool.priceNumeric > 50) {
    score -= 5;
  }

  // Skill level fit (0-25 points)
  if (parsed.skillLevel === null) {
    score += 10;
  } else if (parsed.skillLevel === tool.skillLevel) {
    score += 25;
    reasons.push(`Perfect for your ${parsed.skillLevel} skill level`);
  } else if (
    parsed.skillLevel === "intermediate" && tool.skillLevel === "beginner"
  ) {
    score += 15;
    reasons.push(`Easy to use even with your experience`);
  } else if (
    parsed.skillLevel === "advanced" &&
    (tool.skillLevel === "intermediate" || tool.skillLevel === "beginner")
  ) {
    score += 10;
    reasons.push(`Accessible, though you may want deeper features`);
  } else if (
    parsed.skillLevel === "beginner" && tool.skillLevel === "advanced"
  ) {
    score -= 10;
  }

  // Tag overlap bonus (0-10 points)
  const inputWords = new Set(parsed.raw.toLowerCase().split(/\s+/));
  const tagOverlap = tool.tags.filter(t => inputWords.has(t)).length;
  score += Math.min(tagOverlap * 3, 10);

  return { score, reasons };
}

interface Recommendation {
  tool: Tool;
  confidence: Confidence;
  reasons: string[];
  score: number;
}

function getRecommendations(parsed: ParsedInput): Recommendation[] {
  const scored: Recommendation[] = toolCatalog.map((tool) => {
    const { score, reasons } = scoreTool(tool, parsed);

    let confidence: Confidence;
    if (score >= 50) confidence = "strong";
    else if (score >= 30) confidence = "good";
    else confidence = "consider";

    return { tool, confidence, reasons, score };
  });

  // Sort by score descending
  scored.sort((a, b) => b.score - a.score);

  // Take top 3, but filter out negative scores unless there's nothing else
  let top = scored.filter((r) => r.score > 0).slice(0, 3);
  if (top.length === 0) {
    top = scored.slice(0, 2);
    // Add fallback reasoning
    top.forEach((r) => {
      if (r.reasons.length === 0) {
        r.reasons.push("A versatile tool that broadly matches your interests");
      }
      r.confidence = "consider";
    });
  }

  // Ensure diversity: if top 3 are all same category and there are fewer than 3,
  // that's fine. But if we have only 3 and they're all the same, try to include
  // something from a different category if there's a good runner-up
  if (top.length === 3) {
    const allSameCat = top.every((r) => r.tool.category === top[0].tool.category);
    if (allSameCat) {
      const alt = scored.find(
        (r) => r.tool.category !== top[0].tool.category && r.score > 10
      );
      if (alt) {
        top[2] = alt;
      }
    }
  }

  return top;
}

function categoryIcon(cat: Category): string {
  const icons: Record<Category, string> = {
    writing: "📝",
    coding: "💻",
    image: "🎨",
    productivity: "⚡",
    research: "🔍",
    "audio-video": "🎬",
  };
  return icons[cat];
}

function categoryLabel(cat: Category): string {
  const labels: Record<Category, string> = {
    writing: "AI Writing & Content",
    coding: "AI Coding",
    image: "AI Image & Design",
    productivity: "AI Productivity",
    research: "AI Research",
    "audio-video": "AI Audio & Video",
  };
  return labels[cat];
}

function skillLabel(level: SkillLevel): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

function confidenceBadge(confidence: Confidence) {
  switch (confidence) {
    case "strong":
      return {
        label: "Strong match",
        color: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
        dot: "bg-emerald-400",
      };
    case "good":
      return {
        label: "Good match",
        color: "bg-brand-500/15 text-brand-300 border-brand-500/25",
        dot: "bg-brand-400",
      };
    case "consider":
      return {
        label: "Worth considering",
        color: "bg-amber-500/15 text-amber-300 border-amber-500/25",
        dot: "bg-amber-400",
      };
  }
}

/* -------------------------------------------------------------------------- */
/*  Progressive Disclosure Questions                                           */
/* -------------------------------------------------------------------------- */

type Question =
  | { type: "category"; message: string; options: { label: string; value: Category }[] }
  | { type: "budget"; message: string; options: { label: string; value: ParsedInput["budgetTier"] }[] }
  | { type: "skill"; message: string; options: { label: string; value: SkillLevel }[] };

function getFollowUpQuestion(parsed: ParsedInput): Question | null {
  // If no category detected
  if (parsed.categories.length === 0) {
    return {
      type: "category",
      message: "What kind of tool are you looking for?",
      options: [
        { label: "📝 Writing & Content", value: "writing" },
        { label: "💻 Coding & Development", value: "coding" },
        { label: "🎨 Image & Design", value: "image" },
        { label: "⚡ Productivity & Automation", value: "productivity" },
        { label: "🔍 Research & Search", value: "research" },
        { label: "🎬 Audio & Video", value: "audio-video" },
      ],
    };
  }

  // If ambiguous (too many categories)
  if (parsed.categories.length > 2) {
    return {
      type: "category",
      message: "Which of these is your top priority right now?",
      options: parsed.categories.slice(0, 4).map((cat) => ({
        label: `${categoryIcon(cat)} ${categoryLabel(cat)}`,
        value: cat,
      })),
    };
  }

  // If budget unknown
  if (parsed.budgetTier === "unknown") {
    return {
      type: "budget",
      message: "What's your approximate budget?",
      options: [
        { label: "🆓 Free only", value: "free" },
        { label: "💵 Under $20/month", value: "under-20" },
        { label: "💰 $20–50/month", value: "20-50" },
        { label: "🏢 No limit", value: "unlimited" },
      ],
    };
  }

  // If skill level unknown
  if (parsed.skillLevel === null) {
    return {
      type: "skill",
      message: "How comfortable are you with technology?",
      options: [
        { label: "🌱 Beginner — I'm new to this", value: "beginner" },
        { label: "🌿 Intermediate — I have some experience", value: "intermediate" },
        { label: "🌳 Advanced — I'm very technical", value: "advanced" },
      ],
    };
  }

  return null;
}

/* -------------------------------------------------------------------------- */
/*  Page Component                                                              */
/* -------------------------------------------------------------------------- */

function AiToolFinder() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<Recommendation[] | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [parsedInput, setParsedInput] = useState<ParsedInput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) {
      setError("Please describe what you're looking for.");
      return;
    }
    setError(null);
    setIsAnalyzing(true);
    setQuestion(null);

    // Simulate a brief analysis delay for UX
    setTimeout(() => {
      const parsed = parseInput(trimmed);
      setParsedInput(parsed);

      const followUp = getFollowUpQuestion(parsed);
      if (followUp) {
        setQuestion(followUp);
        setResults(null);
      } else {
        const recs = getRecommendations(parsed);
        setResults(recs);
      }
      setIsAnalyzing(false);

      // Scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 600);
  }, [input]);

  const handleQuestionAnswer = useCallback(
    (answer: string) => {
      if (!parsedInput) return;
      setQuestion(null);
      setIsAnalyzing(true);

      setTimeout(() => {
        const updated: ParsedInput = { ...parsedInput };
        if (question?.type === "category") {
          updated.categories = [answer as Category];
          updated.ambiguous = false;
        } else if (question?.type === "budget") {
          updated.budgetTier = answer as ParsedInput["budgetTier"];
        } else if (question?.type === "skill") {
          updated.skillLevel = answer as SkillLevel;
        }

        // Check if more questions needed
        const nextQ = getFollowUpQuestion(updated);
        if (nextQ) {
          setParsedInput(updated);
          setQuestion(nextQ);
          setResults(null);
        } else {
          const recs = getRecommendations(updated);
          setResults(recs);
        }
        setIsAnalyzing(false);

        setTimeout(() => {
          resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }, 400);
    },
    [parsedInput, question]
  );

  const handleReset = useCallback(() => {
    setInput("");
    setResults(null);
    setQuestion(null);
    setParsedInput(null);
    setError(null);
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  return (
    <div className="min-h-dvh">
      {/* ── Nav ─────────────────────────────────────────────────────────── */}
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-surface-900/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-2.5 text-lg font-bold text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-black text-white">
              TF
            </span>
            <span className="hidden sm:inline">TechFlow Intelligence</span>
            <span className="sm:hidden">TechFlow</span>
          </a>
          <a
            href="/"
            className="text-sm font-medium text-gray-400 transition-colors hover:text-white"
          >
            ← Back home
          </a>
        </div>
      </nav>

      {/* ── Main Content ────────────────────────────────────────────────── */}
      <main className="pt-20">
        {/* Hero area */}
        <section className="relative overflow-hidden pb-12 pt-12 sm:pt-20">
          {/* Background glow */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/20 blur-[100px]" />
            <div className="absolute bottom-0 right-0 h-[300px] w-[400px] translate-x-1/3 rounded-full bg-cyan-500/8 blur-[80px]" />
          </div>

          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
                </span>
                AI Tool Finder
              </div>
              <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Find the{" "}
                <span className="gradient-text">Perfect AI Tool</span>{" "}
                for Your Needs
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
                Describe what you&apos;re looking for and we&apos;ll match you with
                the best AI tools — with clear reasoning, not guesswork.
              </p>
            </div>

            {/* ── Input Area ────────────────────────────────────────────── */}
            <div className="mx-auto mt-10 max-w-2xl">
              <div className="glass-card relative overflow-hidden p-1">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (error) setError(null);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder='E.g., "I&apos;m a startup founder who needs AI to write investor emails and blog posts, budget around $30/month"'
                  rows={3}
                  className="w-full resize-none rounded-2xl border-0 bg-transparent px-6 py-5 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-lg"
                  disabled={isAnalyzing}
                />
                <div className="flex items-center justify-between px-5 pb-3">
                  <span className="text-xs text-gray-600">
                    Press Enter to search • Be specific for better results
                  </span>
                  <button
                    onClick={handleSubmit}
                    disabled={isAnalyzing || !input.trim()}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/35 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isAnalyzing ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Find Tools
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p className="mt-3 text-center text-sm text-red-400">{error}</p>
              )}

              {/* Example prompts */}
              {!results && !question && !isAnalyzing && (
                <div className="mt-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-gray-600 text-center">
                    Try an example
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {[
                      "I need AI for writing blog posts and social media, I'm a beginner, budget under $20/mo",
                      "I'm a developer looking for AI coding tools, professional use, willing to pay $30-50/month",
                      "I want to create AI-generated images for my marketing, free tools only, easy to use",
                    ].map((example) => (
                      <button
                        key={example}
                        onClick={() => setInput(example)}
                        className="rounded-full border border-white/10 bg-surface-700/50 px-4 py-2 text-xs text-gray-400 transition-all hover:border-brand-500/30 hover:text-gray-300"
                      >
                        {example.length > 70 ? example.slice(0, 70) + "..." : example}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── Follow-up Questions ───────────────────────────────────────── */}
        {question && (
          <section className="pb-12">
            <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
              <div className="glass-card p-8 text-center animate-in fade-in">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-2xl">
                  🤔
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {question.message}
                </h3>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {question.options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleQuestionAnswer(opt.value)}
                      className="rounded-full border border-white/10 bg-surface-700/60 px-5 py-2.5 text-sm font-medium text-gray-200 transition-all hover:border-brand-500/40 hover:bg-brand-500/10 hover:text-white"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => {
                    // Skip this question — provide a default
                    if (question.type === "category" && parsedInput) {
                      handleQuestionAnswer(parsedInput.categories[0] || "writing");
                    } else if (question.type === "budget") {
                      handleQuestionAnswer("unlimited");
                    } else if (question.type === "skill") {
                      handleQuestionAnswer("beginner");
                    }
                  }}
                  className="mt-4 text-xs text-gray-600 hover:text-gray-400 transition-colors"
                >
                  Skip — just show me the best matches
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ── Results ───────────────────────────────────────────────────── */}
        {results && (
          <section ref={resultsRef} className="pb-20 pt-4 sm:pb-28">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              {/* Results header */}
              <div className="mb-8 text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
                  {results.length === 1 ? "Your Recommendation" : "Your Recommendations"}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  {results.length === 1
                    ? "Here's your best match"
                    : `Top ${results.length} matches for your needs`}
                </h2>
                {parsedInput && (
                  <p className="mt-2 text-sm text-gray-500">
                    Based on: &ldquo;{parsedInput.useCase.length > 100
                      ? parsedInput.useCase.slice(0, 100) + "..."
                      : parsedInput.useCase}&rdquo;
                  </p>
                )}
              </div>

              {/* Result cards */}
              <div className="space-y-6">
                {results.map((rec, idx) => {
                  const badge = confidenceBadge(rec.confidence);
                  return (
                    <div
                      key={rec.tool.id}
                      className="glass-card group overflow-hidden transition-all hover:border-brand-500/25"
                    >
                      <div className="p-6 sm:p-8">
                        {/* Header row */}
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            {/* Rank badge */}
                            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-700/20 text-2xl">
                              {categoryIcon(rec.tool.category)}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-xl font-bold text-white">
                                  {rec.tool.name}
                                </h3>
                                <span className="text-sm text-gray-500">
                                  by {rec.tool.vendor}
                                </span>
                              </div>
                              <div className="mt-1 flex items-center gap-2 flex-wrap">
                                <span className="inline-flex items-center rounded-full bg-surface-700/60 px-2.5 py-0.5 text-xs font-medium text-gray-300">
                                  {categoryLabel(rec.tool.category)}
                                </span>
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge.color}`}
                                >
                                  <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                                  {badge.label}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Score bar */}
                          <div className="hidden sm:flex items-center gap-2">
                            <div className="h-2 w-20 overflow-hidden rounded-full bg-surface-700">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-700"
                                style={{
                                  width: `${Math.min((rec.score / 60) * 100, 100)}%`,
                                }}
                              />
                            </div>
                            <span className="text-xs text-gray-600">
                              {rec.score}/60
                            </span>
                          </div>
                        </div>

                        {/* Why this fits */}
                        <div className="mt-5 rounded-xl bg-surface-700/40 p-4">
                          <p className="text-xs font-semibold uppercase tracking-wider text-brand-400">
                            Why this fits you
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {rec.reasons.map((reason, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75" />
                                </svg>
                                {reason}
                              </li>
                            ))}
                          </ul>
                          {rec.confidence === "consider" && idx === 0 && (
                            <p className="mt-2 text-xs text-amber-400/80">
                              No tools match all your criteria exactly. Here&apos;s the closest match —{" "}
                              {rec.tool.hasFreeTier
                                ? "it has a free tier so you can try risk-free."
                                : rec.tool.priceNumeric > 0
                                  ? `it costs ~$${rec.tool.priceNumeric}/mo but is worth it for your needs.`
                                  : "it&apos;s a great starting point."}
                            </p>
                          )}
                        </div>

                        {/* Details row */}
                        <div className="mt-5 grid gap-4 sm:grid-cols-3">
                          <div className="rounded-lg bg-surface-700/30 p-3">
                            <p className="text-xs font-medium text-gray-500">Pricing</p>
                            <p className="mt-1 text-sm font-semibold text-white">
                              {rec.tool.pricing.split(" / ")[0]}
                            </p>
                            {rec.tool.hasFreeTier && (
                              <span className="mt-0.5 inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                                Free tier available
                              </span>
                            )}
                          </div>
                          <div className="rounded-lg bg-surface-700/30 p-3">
                            <p className="text-xs font-medium text-gray-500">Skill Level</p>
                            <p className="mt-1 text-sm font-semibold text-white">
                              {skillLabel(rec.tool.skillLevel)}
                            </p>
                          </div>
                          <div className="rounded-lg bg-surface-700/30 p-3">
                            <p className="text-xs font-medium text-gray-500">Best For</p>
                            <p className="mt-1 text-sm font-medium text-gray-300 leading-snug">
                              {rec.tool.bestUseCase}
                            </p>
                          </div>
                        </div>

                        {/* Value prop */}
                        <p className="mt-4 text-sm leading-relaxed text-gray-400 italic">
                          &ldquo;{rec.tool.valueProp}&rdquo;
                        </p>

                        {/* Action */}
                        <div className="mt-5 flex items-center gap-3">
                          <a
                            href={`https://www.google.com/search?q=${encodeURIComponent(rec.tool.name + " " + rec.tool.vendor + " AI tool")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/20 transition-all hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/30"
                          >
                            Learn More
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Try again */}
              <div className="mt-10 text-center">
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-gray-400 transition-all hover:border-white/25 hover:text-white"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                  </svg>
                  Try a different search
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ── Empty state (before first search, no results yet) ──────────── */}
        {!results && !question && !isAnalyzing && (
          <section className="pb-20 sm:pb-28">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    icon: "🎯",
                    title: "Be Specific",
                    desc: "Mention your use case, budget, and experience level. The more detail, the better the match.",
                  },
                  {
                    icon: "🧠",
                    title: "Intelligent Matching",
                    desc: "Our engine analyzes your inputs against a curated catalog of 50+ tools across 6 categories.",
                  },
                  {
                    icon: "💡",
                    title: "Clear Reasoning",
                    desc: "Every recommendation includes a plain-English explanation of why each tool fits your needs.",
                  },
                ].map((tip) => (
                  <div
                    key={tip.title}
                    className="glass-card p-6 text-center"
                  >
                    <div className="text-3xl">{tip.icon}</div>
                    <h3 className="mt-3 text-sm font-semibold text-white">
                      {tip.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-gray-400">
                      {tip.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Categories quick reference */}
              <div className="mt-10 text-center">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-600">
                  We cover 6 categories
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {(
                    ["writing", "coding", "image", "productivity", "research", "audio-video"] as Category[]
                  ).map((cat) => (
                    <span
                      key={cat}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/5 bg-surface-800/60 px-3 py-1.5 text-xs text-gray-400"
                    >
                      {categoryIcon(cat)} {categoryLabel(cat)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-black text-white">
                TF
              </span>
              <span className="text-sm font-semibold text-white">TechFlow Intelligence</span>
            </div>
            <p className="text-xs text-gray-600">
              &copy; 2026 TechFlow Intelligence. AI-powered technology recommendations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
