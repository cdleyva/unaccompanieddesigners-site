import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { support, lastUpdated } from "@/content/legal/rooted-and-remedied";

const title = "Support — Unaccompanied Designers";
const description =
  "How to get help with an Unaccompanied Designers app, and what to include when you write.";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: () => (
    <LegalPage title="Support" lastUpdated={lastUpdated} markdown={support} />
  ),
});
