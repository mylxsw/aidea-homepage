import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { App } from "./App";
import { homePage, legalPaths, notFoundPage, PageContent, sitePages, siteUrl } from "./site-pages";

const imageUrl = siteUrl + "/og/aidea.png";

function head(page: typeof homePage, noindex = false) {
  const url = siteUrl + page.path;
  const title = page === homePage ? page.title : page.title + " · AIdea";
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      {page === homePage && <meta name="msvalidate.01" content="4E241B20B43A78091B7EC8F47F72B83A" />}
      <meta name="description" content={page.description} />
      {noindex ? <meta name="robots" content="noindex" /> : <>
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="AIdea" />
        <meta property="og:locale" content="zh_CN" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="AIdea 开源 AI 应用，V2.0 已发布，V3 开发中" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={imageUrl} />
      </>}
      {page.schema && <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(page.schema).replaceAll("<", "\\u003c"),
      }} />}
    </>,
  );
}

export function renderFiles(template: string) {
  const staticTemplate = template.replace(/<script\b[^>]*\btype="module"[^>]*><\/script>/, "");
  const fill = (html: string, metadata: string, content: string) =>
    html.replace("<!--page-head-->", () => metadata).replace("<!--app-html-->", () => content);

  const indexed = [homePage.path, ...sitePages.map((page) => page.path), ...legalPaths];
  return {
    "index.html": fill(template, head(homePage), renderToString(<App />)),
    ...Object.fromEntries(sitePages.map((page) => [
      page.path.slice(1) + ".html",
      fill(staticTemplate, head(page), renderToStaticMarkup(<PageContent page={page} />)),
    ])),
    "404.html": fill(staticTemplate, head(notFoundPage, true), renderToStaticMarkup(<PageContent page={notFoundPage} />)),
    "robots.txt": "User-agent: *\nAllow: /\n\nSitemap: " + siteUrl + "/sitemap.xml\n",
    "sitemap.xml": '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      indexed.map((path) => "  <url><loc>" + siteUrl + path + "</loc></url>").join("\n") +
      "\n</urlset>\n",
  };
}
