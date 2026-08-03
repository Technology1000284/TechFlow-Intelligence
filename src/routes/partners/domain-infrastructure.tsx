import { createFileRoute } from "@tanstack/react-router";
import { PartnerProfile } from "~/components/partner-profile";
import { getPartner } from "~/lib/partners";

export const Route = createFileRoute("/partners/domain-infrastructure")({
  head: () => ({
    meta: [
      {
        title: "Domain Infrastructure Partner — Web Infrastructure | TechFlow Intelligence",
      },
      {
        name: "description",
        content:
          "Domain Infrastructure Partner provides domain registration, hosting, and online business setup. Explore what it offers and visit the partner site.",
      },
    ],
  }),
  component: DomainInfrastructurePage,
});

function DomainInfrastructurePage() {
  return <PartnerProfile partner={getPartner("domain-infrastructure")!} />;
}
