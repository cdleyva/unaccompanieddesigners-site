import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { studio } from "@/config/studio";

const title = "About — Unaccompanied Designers";
const description =
  "Unaccompanied Designers is a small independent app studio building focused, well-crafted mobile apps.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-5 py-20">
        <h1 className="text-3xl text-foreground">About the studio</h1>
        <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-muted-foreground">
          {studio.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Link
          to="/contact"
          className="mt-8 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Get in touch
        </Link>
      </div>
    </SiteLayout>
  );
}