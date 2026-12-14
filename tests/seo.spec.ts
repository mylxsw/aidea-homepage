import { expect, test } from "@playwright/test";
import { onRequest } from "../functions/_middleware.js";

const canonical = "https://aidea.gulu.ai";
const xUrl = "https://x.com/mylxsw";

test("关闭脚本仍有首页正文、独立说明页和规范网址", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto("http://127.0.0.1:4173/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("个人 AI Agent");
    await expect(page.getByText("V2.0 现行版")).toBeVisible();
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", canonical + "/og/aidea.png");
    await expect(page.locator('head meta[name="msvalidate.01"]'))
      .toHaveAttribute("content", "4E241B20B43A78091B7EC8F47F72B83A");
    const schemas = await page.locator('script[type="application/ld+json"]').textContent();
    const xLink = page.locator(".nav-end").getByRole("link", { name: "X (@mylxsw)" });
    await expect(xLink).toHaveAttribute("href", xUrl);
    await expect(xLink).toHaveAttribute("title", "X (@mylxsw)");
    await expect(xLink.locator("use")).toHaveAttribute("href", "#i-x-brand");
    const graph = JSON.parse(schemas!)["@graph"];
    expect(graph.map((node: { "@type": string }) => node["@type"]))
      .toEqual(["Organization", "SoftwareApplication"]);
    expect(graph[0]).not.toHaveProperty("sameAs");
    expect(graph[0].founder).toEqual({
      "@type": "Person",
      name: "mylxsw",
      alternateName: "@mylxsw",
      url: "https://github.com/mylxsw",
      sameAs: ["https://github.com/mylxsw", xUrl],
    });

    const pages = new Map([
      ["关于 AIdea", ["/about", "AIdea 是什么？"]],
      ["常见问题", ["/faq", "AIdea 常见问题"]],
      ["版本状态", ["/versions", "AIdea 版本状态"]],
      ["下载", ["/download", "下载 AIdea V2.0"]],
      ["私有部署", ["/self-host", "私有部署 AIdea"]],
    ]);
    for (const [label, [path, heading]] of pages) {
      const result = await page.goto("http://127.0.0.1:4173" + path);
      expect(result?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
      await expect(page.getByRole("navigation", { name: "主导航" }).getByRole("link", { name: label, exact: true }))
        .toHaveAttribute("href", path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical + path);
      await expect(page.locator('head meta[name="msvalidate.01"]')).toHaveCount(0);
    }

    await page.goto("http://127.0.0.1:4173/faq");
    const faq = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(faq["@type"]).toBe("FAQPage");
    expect(await page.locator(".docs-answer h2").allTextContents()).toEqual(faq.mainEntity.map((q) => q.name));
    expect(await page.locator(".docs-answer p").allTextContents()).toEqual(faq.mainEntity.map((q) => q.acceptedAnswer.text));
  } finally {
    await page.close();
  }
});

test.describe("预渲染页脚", () => {
  test.use({ javaScriptEnabled: false });

  const groups = {
    产品: [
      ["V2.0 介绍", "/v2"], ["V1.0 归档", "/v1"],
      ["下载", "/download"], ["私有部署", "/self-host"],
    ],
    了解: [
      ["关于 AIdea", "/about"], ["常见问题", "/faq"],
      ["版本状态", "/versions"], ["GitHub", "https://github.com/mylxsw/aidea"],
      ["X (@mylxsw)", xUrl],
    ],
    条款: [
      ["隐私政策", "/privacy-policy.html"], ["用户协议", "/terms-user.html"], ["智慧果", "/zhihuiguo.html"],
    ],
  };

  for (const path of ["/", "/v2", "/v1", "/about", "/faq", "/versions", "/download", "/self-host", "/404.html"]) {
    test(path + " 无脚本可用，明暗主题和四种宽度均无横向溢出", async ({ page }) => {
      await page.goto(path);
      const creator = page.locator('meta[name="twitter:creator"]');
      if (path === "/404.html") await expect(creator).toHaveCount(0);
      else await expect(creator).toHaveAttribute("content", "@mylxsw");
      const footer = page.getByRole("contentinfo");
      const nav = footer.getByRole("navigation", { name: "页脚" });
      await expect(footer).toBeVisible();
      await expect(footer.getByRole("link", { name: "AIdea", exact: true })).toHaveAttribute("href", "/");
      await expect(footer.getByRole("link", { name: "Gulu AI" })).toHaveAttribute("href", "https://gulu.ai/");
      await expect(footer.getByRole("link", { name: "鲁ICP备14009006号-1" })).toHaveAttribute("href", "https://beian.miit.gov.cn/");
      await expect(footer).toContainText("© 2026 AIdea");
      await expect(footer).not.toContainText(/微信交流|x-prometheus|MIT/);
      await expect(footer.locator("p, button")).toHaveCount(0);
      await expect(nav.getByRole("list")).toHaveCount(3);
      for (const [name, links] of Object.entries(groups)) {
        const anchors = nav.getByRole("list", { name }).getByRole("link");
        expect(await anchors.evaluateAll(items => items.map(a => [a.textContent, a.getAttribute("href")]))).toEqual(links);
      }
      if (path === "/") await expect(page.locator(".product-summary")).toHaveCount(0);

      for (const colorScheme of ["light", "dark"] as const) {
        await page.emulateMedia({ colorScheme });
        for (const width of [1440, 768, 390, 320]) {
          await test.step(colorScheme + " " + width + "px", async () => {
            await page.setViewportSize({ width, height: 900 });
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
            const columns = await nav.getByRole("list").evaluateAll(items => items.map(item => {
              const { x, y, right } = item.getBoundingClientRect();
              return { x, y, right };
            }));
            expect(columns[0].y).toBe(columns[1].y);
            expect(columns[1].y).toBe(columns[2].y);
            expect(columns[0].right).toBeLessThanOrEqual(columns[1].x);
            expect(columns[1].right).toBeLessThanOrEqual(columns[2].x);
            const clipped = await footer.getByRole("link").evaluateAll(items => items.filter(item => {
              const { left, right } = item.getBoundingClientRect();
              return left < 0 || right > document.documentElement.clientWidth;
            }).map(item => item.textContent));
            expect(clipped).toEqual([]);
          });
        }
      }
    });
  }
});

test("首页载入后保留互动且 React 没有重新生成页面", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && /hydration|react/i.test(message.text())) errors.push(message.text());
  });
  await page.goto("/?wechat=1");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  const trigger = page.locator(".win .pk");
  await trigger.click();
  await expect(page.getByRole("option", { name: /DeepSeek/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test("爬虫文件、分享图和 404 构建结果", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  const urls = Array.from((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
  expect(urls).toEqual(["/", "/about", "/faq", "/versions", "/download", "/self-host", "/v2", "/v1", "/privacy-policy.html", "/terms-user.html", "/zhihuiguo.html"].map((path) => canonical + path));
  for (const url of urls) expect((await request.get(new URL(url).pathname)).status()).toBe(200);

  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: " + canonical + "/sitemap.xml");
  const llms = await request.get("/llms.txt");
  const llmsText = await llms.text();
  expect(llmsText).toContain(canonical + "/faq");
  expect(llmsText).toContain(`[X (@mylxsw)](${xUrl})`);
  const image = await request.get("/og/aidea.png");
  expect(image.headers()["content-type"]).toBe("image/png");
  const png = await image.body();
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  expect((await request.get("/missing-seo-page-404")).status()).toBe(404);
});

test("只跳转旧镜像页面和 www 别名，保留 query 与旧客户端路径", () => {
  const resolve = (url: string) => onRequest({
    request: new Request(url),
    next: () => new Response("asset"),
  });
  for (const [url, path] of [
    ["https://ai.aicode.cc/?x=%E4%B8%AD&x=2", "/?x=%E4%B8%AD&x=2"],
    ["https://ai.aicode.cc/v2?x=1", "/v2?x=1"],
    ["https://ai.aicode.cc/v2.html?x=1", "/v2?x=1"],
    ["https://ai.aicode.cc/v1?x=1", "/v1?x=1"],
    ["https://ai.aicode.cc/v1.html?x=1", "/v1?x=1"],
    ["https://ai.aicode.cc/about.html?x=1", "/about?x=1"],
    ["https://ai.aicode.cc/llms.txt?x=1", "/llms.txt?x=1"],
    ["https://ai.aicode.cc/sitemap.xml", "/sitemap.xml"],
    ["https://ai.aicode.cc/privacy-policy", "/privacy-policy.html"],
    ["https://ai.aicode.cc/terms-user", "/terms-user.html"],
    ["https://ai.aicode.cc/zhihuiguo", "/zhihuiguo.html"],
    ["https://aidea.gulu.ai/privacy?x=%E4%B8%AD&x=2", "/privacy-policy.html?x=%E4%B8%AD&x=2"],
    ["https://www.aidea.gulu.ai/privacy/", "/privacy-policy.html"],
    ["https://www.aidea.gulu.ai/download?x=1", "/download?x=1"],
  ]) {
    const response = resolve(url);
    expect(response.status).toBe(301);
    expect(response.headers.get("Location")).toBe(canonical + path);
  }
  for (const path of ["/privacy-policy.html", "/terms-user.html", "/zhihuiguo.html", "/robots.txt", "/.well-known/apple-app-site-association", "/wechat-login/id", "/wechat-links/id", "/app-download/v1.html", "/missing"]) {
    expect(resolve("https://ai.aicode.cc" + path).status).toBe(200);
  }
  expect(resolve("https://aidea.aicode.cc/").status).toBe(200);
});

test("下载、版本与部署的结构化数据和正文一致", async ({ page }) => {
  const readSchema = async (path: string, type: string) => {
    await page.goto(path);
    const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    expect(schema["@type"]).toBe(type);
    expect(schema.url).toBe(canonical + path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(schema.name ?? schema.headline);
    await expect(page.locator(".docs-intro")).toHaveText(schema.description);
    return schema;
  };

  const download = await readSchema("/download", "WebPage");
  expect(download.mainEntity["@type"]).toBe("SoftwareApplication");
  expect(download.mainEntity.downloadUrl).toHaveLength(3);
  for (const url of download.mainEntity.downloadUrl) {
    await expect(page.locator(`main a[href="${url}"]`)).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "打开 Web 版" }).first())
    .toHaveAttribute("href", download.potentialAction.target);

  const versions = await readSchema("/versions", "CollectionPage");
  expect(versions.mainEntity["@type"]).toBe("ItemList");
  expect(versions.mainEntity.itemListElement).toHaveLength(3);
  for (const item of versions.mainEntity.itemListElement) {
    const section = page.locator(new URL(item.url).hash);
    await expect(section.locator("h2")).toHaveText(item.name);
    await expect(section.locator("p").first()).toHaveText(item.description);
  }

  const deployment = await readSchema("/self-host", "TechArticle");
  expect(await page.locator("main h2").allTextContents()).toEqual(deployment.articleSection);
  await expect(page.locator("main")).toContainText(deployment.dependencies);
  for (const url of deployment.isBasedOn) {
    const links = await page.locator("main a").evaluateAll((anchors) => anchors.map((a) => (a as HTMLAnchorElement).href));
    expect(links).toContain(new URL(url).href);
  }
});
