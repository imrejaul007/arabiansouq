// Follow plain, server-rendered navigation within one language. A translated
// switcher, JSON-LD reference or hreflang tag cannot rescue an orphan.
export function pageLinks(url, body) {
  const source = new URL(url);
  const locale = source.pathname.split("/")[1];
  const links = new Set();
  const html = body.replace(
    /<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi,
    "",
  );
  for (const [tag] of html.matchAll(/<a\s[^>]*>/gi)) {
    if (/\srel\s*=\s*["'][^"']*\bnofollow\b/i.test(tag)) continue;
    const href = tag.match(/\shref\s*=\s*(["'])(.*?)\1/i)?.[2];
    if (!href) continue;
    try {
      const link = new URL(href.replaceAll("&amp;", "&"), source);
      link.hash = "";
      if (
        link.origin === source.origin &&
        link.pathname.split("/")[1] === locale
      )
        links.add(link.href);
    } catch {
      /* Invalid targets are not navigation paths. */
    }
  }
  return links;
}

export function crawlDepths(origin, graph) {
  const queue = ["en", "ar"].map((lang) => origin + "/" + lang);
  const depths = new Map(queue.map((url) => [url, 0]));
  for (const url of queue) {
    for (const link of graph.get(url) ?? []) {
      if (graph.has(link) && !depths.has(link)) {
        depths.set(link, depths.get(url) + 1);
        queue.push(link);
      }
    }
  }
  return depths;
}
