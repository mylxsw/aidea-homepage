const canonical = "https://aidea.gulu.ai";
const mirrorPages = new Set(["/", "/about", "/faq", "/versions", "/download", "/self-host"]);

export function onRequest({ request, next }) {
  const url = new URL(request.url);
  const page = url.pathname.replace(/\/index\.html$|\.html$|\/$/, "") || "/";
  const isLegacyMirror = url.hostname === "ai.aicode.cc" && mirrorPages.has(page);
  const isWww = url.hostname === "www.aidea.gulu.ai";

  if (!isLegacyMirror && !isWww) return next();

  const target = new URL(canonical);
  target.pathname = isLegacyMirror ? page : url.pathname;
  target.search = url.search;
  return new Response(null, {
    status: 301,
    headers: {
      Location: target.href,
      "Strict-Transport-Security": "max-age=31536000",
    },
  });
}
