/**
 * Prefixes a root-relative site path with the deploy base.
 *
 * The custom domain serves the site from "/", but the GitHub Pages test URL
 * serves it from "/<repo>/". Vite's BASE_URL carries that prefix, so plain
 * <a href="/..."> links and asset paths must go through this helper.
 * External, mailto and hash-only links are returned unchanged.
 */
export function withBase(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const base = import.meta.env.BASE_URL || "/";
  return base.replace(/\/$/, "") + path;
}
