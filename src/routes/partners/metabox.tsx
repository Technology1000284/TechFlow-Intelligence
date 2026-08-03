import { createFileRoute } from "@tanstack/react-router";
import { PartnerProfile } from "~/components/partner-profile";
import { getPartner } from "~/lib/partners";

export const Route = createFileRoute("/partners/metabox")({
  head: () => ({
    meta: [
      { title: "MetaBox — No-Code Website Platform | TechFlow Intelligence" },
      {
        name: "description",
        content:
          "MetaBox is a no-code website creation platform for building business websites without code. Explore what it offers and visit the partner site.",
      },
    ],
  }),
  component: MetaBoxPage,
});

function MetaBoxPage() {
  return <PartnerProfile partner={getPartner("metabox")!} />;
}
