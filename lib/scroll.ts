/**
 * Anchor navigation for the one-page layout.
 *
 * The burger overlay locks `body` while open, so a plain `<a href="#x">`
 * fires while scrolling is still frozen and lands nowhere. Callers pass a
 * delay long enough for the overlay to release the page.
 */
export function scrollToAnchor(href: string, delay = 0): boolean {
  if (!href.startsWith("#")) return false;

  const id = href.slice(1);

  const run = () => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    window.history.replaceState(null, "", id === "top" ? " " : href);
  };

  if (delay > 0) window.setTimeout(run, delay);
  else run();

  return true;
}

/**
 * The nav's hrefs are all in-page anchors (`#rooms`, `#contact`…), which
 * only resolve while already on `/`. Anywhere else — `/rooms` today — the
 * same click has to leave the page first, so it needs the anchor stitched
 * onto the home path instead.
 */
export function resolveHref(pathname: string, href: string): string {
  if (!href.startsWith("#")) return href;
  return pathname === "/" ? href : `/${href}`;
}
