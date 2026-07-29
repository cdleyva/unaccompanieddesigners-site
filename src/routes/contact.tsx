import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { studio } from "@/config/studio";

const title = "Contact — Unaccompanied Designers";
const description =
  "Get in touch with Unaccompanied Designers about our apps, support questions, or press.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-5 py-20">
        <h1 className="text-3xl text-foreground">Contact</h1>
        <p className="mt-4 text-muted-foreground">
          Questions about one of our apps, support, or partnerships? Email us and we'll get back
          to you.
        </p>
        <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-soft">
          <p className="text-sm font-medium text-foreground">Email</p>
          <a
            href={`mailto:${studio.contactEmail}`}
            className="mt-1 inline-block text-primary hover:text-primary-hover"
          >
            {studio.contactEmail}
          </a>
          <p className="mt-4 text-xs text-muted-foreground">
            PLACEHOLDER — replace with the studio's real contact address.
          </p>
        </div>
      </div>
    </SiteLayout>
  );
}