import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

const title = "EmberWatch emergency disclaimer — Unaccompanied Designers";
const description =
  "Emergency services disclaimer for the EmberWatch personal safety app by Unaccompanied Designers.";

export const Route = createFileRoute("/products/emberwatch/emergency-disclaimer")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: () => <LegalPage title="Emergency disclaimer" appName="EmberWatch" />,
});