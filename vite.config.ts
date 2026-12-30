import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// SITE_BASE lets the same source build for the GitHub Pages test URL
// (/unaccompanieddesigners-site/) or for the custom domain (/).
// Defaults to the custom-domain root.
const base = process.env.SITE_BASE || "/";
const prefix = base.replace(/\/$/, "");

const productIds = ["rooted-and-remedied", "emberwatch", "cornerstone", "leap-and-burrow"];
const paths = [
  "/", "/about", "/contact", "/privacy", "/support", "/terms", "/admin",
  "/products/emberwatch/delete-account",
  "/products/emberwatch/emergency-disclaimer",
  "/products/rooted-and-remedied/delete-account",
  ...productIds.flatMap((id) => ["/products/" + id, "/products/" + id + "/privacy", "/products/" + id + "/terms"]),
];

export default defineConfig({
  vite: { base },
  tanstackStart: {
    server: { entry: "server" },
    router: { basepath: base },
    prerender: { enabled: true, crawlLinks: true },
    pages: [
      ...paths.map((p) => ({ path: prefix + p })),
      // Source for 404.html (see scripts/pages-postbuild.py).
      {
        path: prefix + "/page-not-found",
      },
    ],
  },
});
