import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { getProduct } from "@/config/products";
import { getLegal } from "@/content/legal";

export const Route = createFileRoute("/products/$id/privacy")({
  head: ({ params }) => {
    const name = getProduct(params.id)?.name ?? "App";
    const title = `${name} privacy policy — Unaccompanied Designers`;
    const description = `Privacy policy for the ${name} mobile app by Unaccompanied Designers.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ProductPrivacy,
});

function ProductPrivacy() {
  const { id } = Route.useParams();
  const product = getProduct(id);
  const legal = getLegal(id);
  return (
    <LegalPage
      title="Privacy policy"
      appName={product?.name ?? "App not found"}
      lastUpdated={legal?.lastUpdated}
      markdown={legal?.privacy}
    />
  );
}
