import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { App } from "./App";
import { homePage, legalPaths, notFoundPage, PageContent, sitePages, siteUrl } from "./site-pages";

import { screens as v2Screens } from "./data/v2-screens";
import { platformFromAgent } from "./data/platforms";
import { V1Page } from "./pages/V1Page";
import { V2Page } from "./pages/V2Page";

const versionPages = [
  { path: "/v2", name: "V2Page", title: "AIdea V2.0 · 多模型 AI 聊天", version: "2.0",
    description: "开源的多模型 AI 聊天客户端，支持 macOS、Windows、Android 与 Web，可私有部署。", body: <V2Page /> },
  { path: "/v1", name: "V1Page", title: "AIdea V1.0 · 历史归档", version: "1.0",
    description: "AIdea V1.0 的历史界面、1.0.15 安装包与 v1.x 源码。", body: <V1Page /> },
];
const imageUrl = siteUrl + "/og/aidea.png";

function head(page: typeof homePage, noindex = false) {
  const url = siteUrl + page.path;
  const title = page === homePage || versionPages.some(v => v.path === page.path) ? page.title : page.title + " · AIdea";
  return renderToStaticMarkup(
    <>
      <title>{title}</title>
      {page.path === "/v2" && <script dangerouslySetInnerHTML={{ __html:
        `(() => {
          const os = (${platformFromAgent.toString()})(navigator.userAgent, navigator.maxTouchPoints);
          document.documentElement.dataset.previewOs = os;
          if (os === "ios" || os === "android") {
            const sprite = document.createElement("link");
            sprite.rel = "preload";
            sprite.as = "image";
            sprite.type = "image/avif";
            sprite.fetchPriority = "high";
            sprite.href = ${JSON.stringify(v2Screens[2].sources[0].avif)};
            document.head.append(sprite);
          }
        })();`
      }} />}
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
        <meta name="twitter:creator" content="@mylxsw" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={page.description} />
        <meta name="twitter:image" content={imageUrl} />
      </>}
      {page.schema && <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(page.schema).replaceAll("<", "\\u003c"),
      }} />}
    </>,
  );
}

export function renderFiles(template: string, assetsFor: (entry: string) => { styles: string[]; modules: string[] }) {
  const staticTemplate = template.replace(/<script\b[^>]*\btype="module"[^>]*><\/script>/, "");
  const fill = (html: string, metadata: string, content: string) =>
    html.replace("<!--page-head-->", () => metadata).replace("<!--app-html-->", () => content);

  const indexed = [homePage.path, ...sitePages.map((page) => page.path), ...versionPages.map(page => page.path), ...legalPaths];
  return {
    "index.html": fill(template, head(homePage), renderToString(<App />)),
    ...Object.fromEntries(versionPages.map(page => {
      const { styles, modules } = assetsFor("src/pages/" + page.name + ".tsx");
      const schema = {
        "@context": "https://schema.org", "@type": "WebPage",
        url: siteUrl + page.path, name: page.title, description: page.description,
        mainEntity: { "@type": "SoftwareApplication", name: "AIdea", softwareVersion: page.version, applicationCategory: "UtilitiesApplication" },
      };
      const links = renderToStaticMarkup(<>
        {styles.map(file => <link key={file} rel="stylesheet" href={"/" + file} />)}
        {modules.map(file => <link key={file} rel="modulepreload" href={"/" + file} crossOrigin="anonymous" />)}
      </>);
      return [page.path.slice(1) + ".html", fill(template.replace("</head>", links + "</head>"),
        head({ ...page, schema }), renderToString(page.body))];
    })),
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
