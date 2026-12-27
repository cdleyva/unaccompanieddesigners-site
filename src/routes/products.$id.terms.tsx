import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { getProduct } from "@/config/products";
import { getLegal } from "@/content/legal";

export const Route = createFileRoute("/products/$id/terms")({
  head: ({ params }) => {
    const name = getProduct(params.id)?.name ?? "App";
    // Unlaunched apps keep their routes but stay out of search results.
    const robots = getProduct(params.id)?.pageEnabled
      ? []
      : [{ name: "robots", content: "noindex, nofollow" }];
    const title = `${name} terms of service — Unaccompanied Designers`;
    const description = `Terms of service for the ${name} mobile app by Unaccompanied Designers.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...robots,
      ],
    };
  },
  component: ProductTerms,
});

function ProductTerms() {
  const { id } = Route.useParams();
  const product = getProduct(id);
  const legal = getLegal(id);
  return (
    <LegalPage
      title="Terms of service"
      appName={product?.name ?? "App not found"}
      lastUpdated={legal?.termsLastUpdated ?? legal?.lastUpdated}
      markdown={legal?.terms}
    />
  );
}
