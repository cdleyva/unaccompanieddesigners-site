import { createFileRoute, Link } from "@tanstack/react-router";

// Build-only source for GitHub Pages' 404.html (scripts/pages-postbuild.py).
// Same markup as the root notFoundComponent, so unknown URLs look like Lovable's 404.
export const Route = createFileRoute("/page-not-found")({
  head: () => ({
    meta: [{ title: "Page not found - Unaccompanied Designers" }, { name: "robots", content: "noindex" }],
  }),
  component: NotFoundPage,
});

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-medium text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-medium text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
