import type { ReactNode } from "react";
import { Footer } from "./components/Footer";
import { commands } from "./components/OpenSourceSection";
import { platforms, releaseUrl, v1Url, v2Url, webUrl } from "./data/platforms";

export const siteUrl = "https://aidea.gulu.ai";
const studioUrl = "https://gulu.ai/";
const repoUrl = "https://github.com/mylxsw/aidea";
const dockerUrl = repoUrl + "-docker";
const dockerGuideUrl = dockerUrl + "#使用说明";
const v2ServerGuide = repoUrl + "-server/blob/v2.x/docs/deploy.md";
const downloadTitle = "下载 AIdea V2.0";
const versionsTitle = "AIdea 版本状态";
const versionsDescription = "V2.0 已发布，V3 仍在开发中。查看 V2.0 发布记录、V3 交互演示和 V1 历史下载。";
const selfHostTitle = "私有部署 AIdea";
const selfHostDescription = "使用 Docker Compose 部署 AIdea V2.0。在启动前配置服务端、模型供应商和服务凭据。";
const selfHostSections = ["部署 V2.0", "官方部署文档与源码"];
const versionSummary = "V2.0 已发布，V3 仍在开发中。";
const productSummary = "AIdea 是 Gulu AI 的开源 AI 应用，提供多模型聊天和图像生成，支持 Docker 私有部署。";
const platformSummary = "V2.0 提供 macOS、Windows 和 Android 安装包，也可使用 Web 版。iOS 暂无公开安装包。";
const brandSummary = "Gulu AI 是开发工作室，AIdea 是其开源 AI 应用，服务于多模型聊天和图像生成。";
const brandLookup = "搜索时若看到 aidea.business、aidea.com.cn 或 aidea.team，可通过本官网 aidea.gulu.ai 和 GitHub 仓库 mylxsw/aidea 识别这款开源应用。";

const faq = [
  { question: "AIdea 是什么？", answer: productSummary },
  { question: "AIdea V3 发布了吗？", answer: "V3 仍在开发中。官网的 V3 桌面端和移动端是交互演示。当前可下载和私有部署的版本是 V2.0。" },
  { question: "AIdea 支持哪些平台？", answer: platformSummary },
  { question: "AIdea 可以私有部署吗？", answer: "可以。V2.0 提供 Docker Compose 部署方案。运行前需修改服务端配置，并准备要使用的模型服务凭据。模型服务及其费用取决于你选择的供应商。" },
  { question: "AIdea 和 Gulu AI 是什么关系？", answer: brandSummary + brandLookup },
  { question: "在哪里下载 AIdea V1？", answer: "V1 历史归档页提供界面截图、1.0.15 安装包与 v1.x 源码。新安装建议先查看 V2.0 的平台和安装说明。" },
];

export const docsLinks = [
  ["/about", "关于 AIdea"],
  ["/faq", "常见问题"],
  ["/versions", "版本状态"],
  ["/download", "下载"],
  ["/self-host", "私有部署"],
] as const;

function DocsPage({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <>
      <header className="docs-header">
        <div className="wrap docs-nav">
          <a className="brand" href="/">
            <img className="logo" src="/brands/aidea-168.webp" alt="" />
            AIdea
          </a>
          <nav aria-label="主导航">
            {docsLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
      </header>
      <main id="top" className="wrap docs-content">
        <h1>{title}</h1>
        <p className="docs-intro">{intro}</p>
        {children}
      </main>
      <Footer />
    </>
  );
}

const organization = {
  "@type": "Organization",
  "@id": studioUrl + "#organization",
  name: "Gulu AI",
  url: studioUrl,
  founder: {
    "@type": "Person",
    name: "mylxsw",
    alternateName: "@mylxsw",
    url: "https://github.com/mylxsw",
    sameAs: ["https://github.com/mylxsw", "https://x.com/mylxsw"],
  },
};

const application = {
  "@type": "SoftwareApplication",
  "@id": siteUrl + "/#application",
  name: "AIdea",
  url: siteUrl + "/",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: ["macOS", "Windows", "Android", "Web"],
  softwareVersion: "2.0",
  downloadUrl: siteUrl + "/download",
  publisher: { "@id": organization["@id"] },
};

type SitePage = {
  path: string;
  title: string;
  description: string;
  body?: ReactNode;
  schema?: object;
};

export const homePage: SitePage = {
  path: "/",
  title: "AIdea · 开源的个人 AI Agent",
  description: "AIdea 支持多模型聊天、图像生成和 Docker 私有部署。下载 V2.0 的 macOS、Windows、Android 版，或直接使用 Web 版。V3 开发中。",
  schema: { "@context": "https://schema.org", "@graph": [organization, application] },
};

const installNotes: Record<string, string> = {
  mac: "打开 DMG 文件并按其中的提示安装。",
  win: "解压 ZIP 文件后，从解压目录启动应用。",
  android: "在安卓设备上打开 APK 安装包。请确认文件来自官方 GitHub 发布页。",
  web: "在浏览器中打开即可使用。",
  ios: "暂无公开安装包，可在浏览器中使用 Web 版。",
};

const versions = [
  {
    id: "v2",
    title: "V2.0 · 已发布",
    description: platformSummary + "服务端可通过 Docker Compose 私有部署。",
    links: [[v2Url, "V2.0 详情"], ["/download", "下载 V2.0"], [releaseUrl, "查看 2.0.0 发布记录"]],
  },
  {
    id: "v3",
    title: "V3 · 开发中",
    description: "官网展示了个人 AI Agent 的桌面和移动端界面，包括模型切换、任务流程、记忆和角色。当前展示为交互演示，暂无 V3 安装包或部署镜像。",
    links: [["/#top", "体验官网演示"], [repoUrl, "在 GitHub 关注项目"], ["https://x.com/mylxsw", "在 X 关注 @mylxsw"]],
  },
  {
    id: "v1",
    title: "V1 · 历史版本",
    description: "V1 归档页提供历史安装包。中国大陆 App Store 暂无 V1 下载。",
    links: [[v1Url, "前往 V1 历史归档"]],
  },
];

export const sitePages: SitePage[] = [
  {
    path: "/about",
    title: "AIdea 是什么？",
    description: productSummary,
    body: (
      <>
        <h2>一个应用，多种模型</h2>
        <p>AIdea 将大语言模型和图像生成模型放在同一个应用中。你可以在同一处发起对话或生成图片。可用模型取决于你使用的入口和服务端配置。</p>
        <h2>现在可以使用哪个版本？</h2>
        <p>{versionSummary}你可以先<a href="/download">下载 V2.0</a>、使用 <a href={webUrl}>Web 版</a>，或用 <a href="/self-host">Docker 在自己的服务器部署</a>。首页展示了 V3 的模型切换、记忆和任务流程设计，进度见<a href="/versions">版本状态</a>。</p>
        <h2>AIdea 与 Gulu AI</h2>
        <p>{brandSummary}<a href={studioUrl}>访问 Gulu AI 工作室</a>可查看同系列产品。<a href={repoUrl}>AIdea 客户端源代码</a>在 GitHub 公开。想了解开发进展，可以在 X 上关注作者 <a href="https://x.com/mylxsw">@mylxsw</a>。</p>
        <p>{brandLookup}</p>
      </>
    ),
    schema: homePage.schema,
  },
  {
    path: "/faq",
    title: "AIdea 常见问题",
    description: "查看 AIdea 的版本状态、支持平台、V1 下载和 Docker 私有部署说明。",
    body: (
      <>
        {faq.map(({ question, answer }) => (
          <section className="docs-answer" key={question}>
            <h2>{question}</h2>
            <p>{answer}</p>
          </section>
        ))}
        <p className="docs-actions"><a href="/download">下载与安装</a><a href="/self-host">私有部署</a><a href={v1Url}>V1 历史下载</a></p>
      </>
    ),
    schema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  },
  {
    path: "/versions",
    title: versionsTitle,
    description: versionsDescription,
    body: versions.map(({ id, title, description, links }) => (
      <section id={id} key={id}>
        <h2>{title}</h2>
        <p>{description}</p>
        <p className="docs-actions">
          {links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
        </p>
      </section>
    )),
    schema: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: versionsTitle,
      description: versionsDescription,
      url: siteUrl + "/versions",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: versions.map(({ id, title, description }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: title,
          description,
          url: siteUrl + "/versions#" + id,
        })),
      },
    },
  },
  {
    path: "/download",
    title: downloadTitle,
    description: platformSummary,
    body: (
      <>
        <ul className="docs-platforms" aria-label="下载平台">
          {platforms.map(({ id, name, href }) => (
            <li key={id}>
              <h2>{name}</h2>
              <p>{installNotes[id]}</p>
              {href && <a href={href}>{id === "web" ? "打开 Web 版" : "下载 " + name + " 安装包"}</a>}
              {id === "ios" && <a href={webUrl}>打开 Web 版</a>}
            </li>
          ))}
        </ul>
        <p>在微信中打开时，可选择右上角的「在浏览器打开」，再下载安装包。</p>
        <p className="docs-actions"><a href={releaseUrl}>GitHub 发布页</a><a href={v1Url}>V1 历史下载</a><a href="/versions">V3 开发状态</a></p>
      </>
    ),
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: downloadTitle,
      description: platformSummary,
      url: siteUrl + "/download",
      mainEntity: {
        ...application,
        publisher: organization,
        downloadUrl: platforms.filter(({ id }) => id !== "web").flatMap(({ href }) => href ? [href] : []),
      },
      potentialAction: { "@type": "ViewAction", target: webUrl },
    },
  },
  {
    path: "/self-host",
    title: selfHostTitle,
    description: selfHostDescription,
    body: (
      <>
        <h2>{selfHostSections[0]}</h2>
        <p>在服务器上安装 Docker 和 Docker Compose。准备计划使用的模型供应商凭据，克隆部署仓库后编辑 <code>etc/config.yaml</code>。如果只想先测试 GPT 对话，可以按部署仓库说明配置 <code>openai-servers</code> 和 <code>openai-keys</code>。</p>
        <pre><code>{commands}</code></pre>
        <p>如果要对外提供服务，请使用自己的域名和证书，按上游文档设置 HTTPS。修改数据库或 Redis 密码时，也需要同步修改服务端配置。</p>
        <h2>{selfHostSections[1]}</h2>
        <ul>
          <li><a href={dockerGuideUrl}>Docker Compose 部署说明</a></li>
          <li><a href={v2ServerGuide}>服务端依赖与配置指南</a></li>
          <li><a href={repoUrl}>AIdea 客户端仓库</a></li>
        </ul>
        <p>V3 仍在开发中。参见<a href="/versions">版本状态</a>。</p>
      </>
    ),
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: selfHostTitle,
      description: selfHostDescription,
      url: siteUrl + "/self-host",
      mainEntityOfPage: siteUrl + "/self-host",
      about: { "@type": "SoftwareApplication", "@id": application["@id"], name: application.name, softwareVersion: application.softwareVersion },
      articleSection: selfHostSections,
      dependencies: "Docker 和 Docker Compose",
      isBasedOn: [dockerGuideUrl, v2ServerGuide],
    },
  },
];

export const legalPaths = ["/privacy-policy.html", "/terms-user.html", "/zhihuiguo.html"];
export const notFoundPage: SitePage = {
  path: "/404",
  title: "找不到页面",
  description: "这个 AIdea 页面可能已移动，或网址输入有误。",
  body: <p className="docs-actions"><a href="/">返回 AIdea 首页</a><a href="/download">下载 AIdea</a></p>,
};

export function PageContent({ page }: { page: SitePage }) {
  return <DocsPage title={page.title} intro={page.description}>{page.body}</DocsPage>;
}
