import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { getProduct } from "@/config/products";

export const Route = createFileRoute("/products/$id/terms")({
  head: ({ params }) => {
    const name = getProduct(params.id)?.name ?? "App";
    const title = `${name} terms of service — Unaccompanied Designers`;
    const description = `Terms of service for the ${name} mobile app by Unaccompanied Designers.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ProductTerms,
});

function ProductTerms() {
  const { id } = Route.useParams();
  const product = getProduct(id);
  return <LegalPage title="Terms of service" appName={product?.name ?? "App not found"} />;
}