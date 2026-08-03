import { createFileRoute } from "@tanstack/react-router";
import { PartnerProfile } from "~/components/partner-profile";
import { getPartner } from "~/lib/partners";

export const Route = createFileRoute("/partners/popai")({
  head: () => ({
    meta: [
      { title: "PopAI — AI Productivity Partner | TechFlow Intelligence" },
      {
        name: "description",
        content:
          "PopAI is an AI productivity platform for document intelligence, research workflows, and business automation. Explore what it offers and visit the partner site.",
      },
    ],
  }),
  component: PopAIPage,
});

function PopAIPage() {
  return <PartnerProfile partner={getPartner("popai")!} />;
}
