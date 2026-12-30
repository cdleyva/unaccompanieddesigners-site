#!/usr/bin/env python3
"""Finish the static build in .output/public for GitHub Pages.

- Writes 404.html: the prerendered "Page not found" screen for a path that
  does not exist, so unknown URLs still return HTTP 404 with the site's design.
- Writes CNAME with the custom domain only when PAGES_CUSTOM_DOMAIN=1 (DNS cutover).
- Writes .nojekyll so files and folders are served as-is.
- Fails if any built file still mentions the retired Ember Watch privacy address.
"""
import os, sys, shutil, pathlib

PUBLIC = pathlib.Path(".output/public")
DOMAIN = "unaccompanieddesigners.com"
base = os.environ.get("SITE_BASE", "/")
prefix = base.rstrip("/")

if not (PUBLIC / "index.html").exists():
    sys.exit("build output missing: .output/public/index.html")

# Lovable's build config pins prerender output to <route>/index.html,
# so the not-found page lands in public and is moved to 404.html.
src_dir = PUBLIC / "page-not-found"
src = src_dir / "index.html"
if not src.exists():
    sys.exit(f"404 source missing: {src}")
shutil.copyfile(src, PUBLIC / "404.html")
shutil.rmtree(src_dir)
for scratch in (pathlib.Path(".pages-404"), PUBLIC / ".pages-404"):
    if scratch.exists():
        shutil.rmtree(scratch)

# A CNAME file makes GitHub redirect the github.io test URL to the custom
# domain, which still points at Lovable. Only publish it at DNS cutover.
if os.environ.get("PAGES_CUSTOM_DOMAIN") == "1":
    (PUBLIC / "CNAME").write_text(DOMAIN + "\n")
elif (PUBLIC / "CNAME").exists():
    (PUBLIC / "CNAME").unlink()
(PUBLIC / ".nojekyll").write_text("")
if (PUBLIC / "_headers").exists():
    (PUBLIC / "_headers").unlink()  # Cloudflare/Netlify only; unused on Pages

bad = []
for p in PUBLIC.rglob("*"):
    if p.is_file() and p.suffix in {".html", ".js", ".txt", ".svg", ".css"}:
        if "privacy" + "@emberwatch.pro" in p.read_text(errors="ignore"):
            bad.append(str(p))
if bad:
    sys.exit("Retired privacy address still present in: " + ", ".join(bad))

pages = sorted(str(p.relative_to(PUBLIC)) for p in PUBLIC.rglob("index.html"))
print(f"GitHub Pages output ready ({len(pages)} pages, base {prefix or '/'})")
for p in pages:
    print("  " + p)
