import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { getLegal } from "@/content/legal";

const title = "Delete your Rooted & Remedied account — Unaccompanied Designers";
const description =
  "How to delete your Rooted & Remedied account and the data in it, from the app or by email.";

export const Route = createFileRoute("/products/rooted-and-remedied/delete-account")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: DeleteAccount,
});

function DeleteAccount() {
  const legal = getLegal("rooted-and-remedied");
  return (
    <LegalPage
      title="Delete your account"
      appName="Rooted & Remedied"
      lastUpdated={legal?.lastUpdated}
      markdown={legal?.deleteAccount}
    />
  );
}
