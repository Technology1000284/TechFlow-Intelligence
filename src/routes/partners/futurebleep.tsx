import { createFileRoute } from "@tanstack/react-router";
import { PartnerProfile } from "~/components/partner-profile";
import { getPartner } from "~/lib/partners";

export const Route = createFileRoute("/partners/futurebleep")({
  head: () => ({
    meta: [
      {
        title: "FutureBleep Technology — Emerging Tech | TechFlow Intelligence",
      },
      {
        name: "description",
        content:
          "FutureBleep Technology covers emerging technology and future innovation. Explore what it offers and visit the partner site.",
      },
    ],
  }),
  component: FutureBleepPage,
});

function FutureBleepPage() {
  return <PartnerProfile partner={getPartner("futurebleep")!} />;
}
