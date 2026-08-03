import { createFileRoute } from "@tanstack/react-router";
import { PartnerProfile } from "~/components/partner-profile";
import { getPartner } from "~/lib/partners";

export const Route = createFileRoute("/partners/macrosoft-store")({
  head: () => ({
    meta: [
      {
        title: "Macrosoft Store — Digital Tools & Software | TechFlow Intelligence",
      },
      {
        name: "description",
        content:
          "Macrosoft Store provides software solutions and digital productivity tools for individuals and businesses. Explore what it offers and visit the partner site.",
      },
    ],
  }),
  component: MacrosoftStorePage,
});

function MacrosoftStorePage() {
  return <PartnerProfile partner={getPartner("macrosoft-store")!} />;
}
