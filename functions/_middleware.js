const canonical = "https://aidea.gulu.ai";
const mirrorPages = new Set(["/", "/about", "/faq", "/versions", "/download", "/self-host", "/v1", "/v2"]);
const legacyPublicPaths = new Map([
  ["/llms.txt", "/llms.txt"],
  ["/sitemap.xml", "/sitemap.xml"],
  ["/privacy-policy", "/privacy-policy.html"],
  ["/terms-user", "/terms-user.html"],
  ["/zhihuiguo", "/zhihuiguo.html"],
]);

export function onRequest({ request, next }) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/index\.html$|\/$/, "") || "/";
  const page = path.replace(/\.html$/, "");
  let destination;

  if (page === "/privacy") {
    destination = "/privacy-policy.html";
  } else if (url.hostname === "ai.aicode.cc") {
    // The released client uses the original .html paths directly.
    destination = legacyPublicPaths.get(path) ?? (mirrorPages.has(page) ? page : undefined);
  } else if (url.hostname === "www.aidea.gulu.ai") {
    destination = url.pathname;
  }

  if (!destination) return next();

  const target = new URL(canonical);
  target.pathname = destination;
  target.search = url.search;
  return new Response(null, {
    status: 301,
    headers: {
      Location: target.href,
      "Strict-Transport-Security": "max-age=31536000",
    },
  });
}
