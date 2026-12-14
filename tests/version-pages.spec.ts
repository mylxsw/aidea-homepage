import { expect, test, type Page } from "@playwright/test";
import { readFileSync, readdirSync, statSync } from "node:fs";

const routes = ["/", "/v2", "/v1"] as const;
const menuButton = (page: Page) => page.getByRole("button", { name: /^历史版本/ });
const screenTabs = (page: Page) => page.getByRole("tablist", { name: "平台截图" });
const downloadTabs = (page: Page) => page.getByRole("tablist", { name: "平台", exact: true });

for (const path of routes) {
  const home = path === "/";
  test(path + " 导航锚点、当前态、键盘和页面恢复", async ({ page }) => {
    await page.goto(path);
    const button = menuButton(page);
    const nav = page.getByRole("navigation", { name: "主导航" });
    await expect(page.getByRole("link", { name: "AIdea 首页" })).toHaveAttribute(
      "href",
      home ? "#top" : "/",
    );
    for (const [label, id] of [
      ["能力", "features"],
      ["开源", "open-source"],
      ["下载", "download"],
    ]) {
      await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute(
        "href",
        (home ? "" : "/") + "#" + id,
      );
    }
    await expect(nav.getByRole("menuitem")).toHaveCount(0);
    await button.press("Enter");
    const items = nav.getByRole("menuitem");
    await expect(items.first()).toBeFocused();
    await expect(items.first()).toHaveAttribute("href", "/v2");
    await expect(items.last()).toHaveAttribute("href", "/v1");
    const current = nav.locator('[aria-current="page"]');
    await expect(current).toHaveCount(home ? 0 : 1);
    if (home) await expect(nav.locator(".vm-ck")).toHaveCount(0);
    else {
      await expect(current).toHaveAttribute("href", path);
      await expect(button).toHaveAccessibleName("历史版本，当前 " + path.slice(1).toUpperCase() + ".0");
      expect(await nav.locator(".vm-l").evaluate((el) => getComputedStyle(el, "::after").width)).toBe(
        "4px",
      );
    }
    for (const [key, index] of [
      ["ArrowUp", 1],
      ["ArrowDown", 0],
      ["End", 1],
      ["Home", 0],
    ] as const) {
      await page.keyboard.press(key);
      await expect(items.nth(index)).toBeFocused();
    }
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    await button.press("ArrowUp");
    await expect(items.last()).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator('.nav-end [aria-label="GitHub"]')).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.locator('.nav-end [aria-label="X (@mylxsw)"]')).toBeFocused();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.press("Space");
    await expect(items.first()).toBeFocused();
    await page.locator("#theme").focus();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.press("ArrowDown");
    await page.evaluate(() => dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })));
    await expect(button).toHaveAttribute("aria-expanded", "false");
    if (!home) {
      await page.evaluate(() => {
        scrollTo({ top: 800, behavior: "instant" });
      });
      const before = await page.evaluate(() => performance.timeOrigin);
      await button.click();
      await current.click();
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      expect(await page.evaluate(() => performance.timeOrigin)).toBe(before);
    }
    await button.press("ArrowDown");
    await items.nth(path === "/v2" ? 1 : 0).press("Space");
    await expect(page).toHaveURL(path === "/v2" ? /\/v1$/ : /\/v2$/);
  });

  test(path + " 鼠标悬停意图、桥接、宽限与点击固定", async ({ page }) => {
    await page.goto(path);
    const button = menuButton(page);
    await page.locator(".nav .brand").focus();
    await page.clock.install();
    await page.clock.pauseAt(new Date(Date.now() + 1000));
    await button.hover();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await page.clock.runFor(89);
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await page.clock.runFor(1);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    const panel = (await page.locator(".vm-menu").boundingBox())!;
    await page.mouse.move(panel.x + panel.width - 8, panel.y + panel.height - 8, { steps: 10 });
    await page.clock.runFor(300);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.mouse.move(1, 200);
    await page.clock.runFor(239);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.mouse.move(panel.x + 10, panel.y + 15);
    await page.clock.runFor(250);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(page.locator(".nav .brand")).toBeFocused();
    await page.mouse.move(1, 200);
    await button.hover();
    await page.clock.runFor(90);
    await button.click();
    await page.mouse.move(1, 200);
    await page.clock.runFor(300);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await page.mouse.click(1, 200);
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await button.hover();
    await page.clock.runFor(90);
    await page.mouse.move(1, 200);
    await page.clock.runFor(240);
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });
}

test.describe("触屏导航", () => {
  test.use({ hasTouch: true, isMobile: true });
  for (const path of routes)
    test(path + " 触屏目标与浮层夹取", async ({ page }) => {
      await page.goto(path);
      for (const width of [768, 421, 420, 390, 360, 320]) {
        await page.setViewportSize({ width, height: 844 });
        const button = menuButton(page);
        await button.dispatchEvent("pointerover", { pointerType: "touch" });
        await expect(button).toHaveAttribute("aria-expanded", "false");
        await button.tap();
        const panel = page.getByRole("menu");
        await expect(panel).toBeVisible();
        const gutter = width <= 700 ? 16 : 24;
        const bounds = (await panel.boundingBox())!;
        expect(bounds.x).toBeGreaterThanOrEqual(gutter - 0.5);
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width - gutter + 0.5);
        for (const item of await panel.getByRole("menuitem").all())
          expect((await item.boundingBox())!.height).toBeGreaterThanOrEqual(46);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        await expect(page.locator(".nl").first()).toBeVisible({ visible: width > 700 });
        for (const label of ["GitHub", "X (@mylxsw)"])
          await expect(page.locator(`.nav-end [aria-label="${label}"]`)).toBeVisible({ visible: width > 420 });
        await expect(page.locator(".nav .brand span")).toBeVisible({ visible: width > 359 });
        if (width === 420 || width === 421) {
          const items = page.locator(".nav .brand, .nav .vm-btn, .nav-end > :visible");
          const boxes = await items.evaluateAll(nodes => nodes.map(node => {
            const { left, right } = node.getBoundingClientRect();
            return { left, right };
          }));
          let previousRight = 0;
          for (const { left, right } of boxes) {
            expect(left).toBeGreaterThanOrEqual(previousRight);
            expect(right).toBeLessThanOrEqual(width);
            previousRight = right;
          }
        }
        // Keep the menu open across a breakpoint to exercise live repositioning.
        await page.setViewportSize({ width: 320, height: 844 });
        await expect
          .poll(async () => (await panel.boundingBox())!.x + (await panel.boundingBox())!.width)
          .toBeLessThanOrEqual(304.5);
        await page.touchscreen.tap(5, 240);
        await expect(button).toHaveAttribute("aria-expanded", "false");
      }
    });
});

test("截图舞台、响应式 sprite、高清观看室与焦点", async ({ page, context }) => {
  await page.goto("/v2");
  const tabs = screenTabs(page);
  await tabs.getByRole("tab", { name: "macOS" }).press("ArrowRight");
  const opener = page.getByRole("button", { name: "放大查看Windows截图" });
  await opener.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("2 / 3");
  await expect(page.locator(".site-content")).toHaveAttribute("inert", "");
  await expect(dialog.getByRole("button", { name: "关闭" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "下一张" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "关闭" })).toBeFocused();
  const zoom = dialog.locator(".lb-img");
  await zoom.click({ position: { x: 160, y: 190 } });
  await expect(zoom).toHaveAttribute("aria-pressed", "true");
  expect((await zoom.boundingBox())!.width).toBe(1600);
  await expect
    .poll(() => dialog.locator("img").evaluate((el) => el.currentSrc))
    .toMatch(/v2-windows-1600-.*\.avif/);
  await zoom.press("Enter");
  await expect(zoom).toHaveAttribute("aria-pressed", "false");
  for (const [key, label] of [
    ["ArrowRight", "3 / 3"],
    ["ArrowRight", "1 / 3"],
    ["ArrowLeft", "3 / 3"],
  ]) {
    await page.keyboard.press(key);
    await expect(dialog).toContainText(label);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
  await tabs.getByRole("tab", { name: "移动端" }).click();
  await expect(page.locator(".phones .scr")).toHaveCount(4);
  for (const [width, columns] of [
    [700, 4],
    [699, 2],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page
        .locator(".phones")
        .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length),
    ).toBe(columns);
  }
  expect(
    await page
      .locator(".scr")
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundImage),
  ).toContain("image-set(");
  const mobile = await context.newPage();
  await mobile.setViewportSize({ width: 390, height: 844 });
  await mobile.addInitScript(() => Object.defineProperty(navigator, "userAgent", { value: "Android" }));
  await mobile.goto("/v2");
  await expect(screenTabs(mobile).getByRole("tab", { name: "移动端" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(downloadTabs(mobile).getByRole("tab", { name: "Android" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await mobile.getByRole("button", { name: "放大查看移动端截图" }).click();
  const view = mobile.locator(".lb-view");
  await view.dispatchEvent("pointerdown", { pointerType: "touch", clientX: 270, clientY: 250 });
  await view.dispatchEvent("pointerup", { pointerType: "touch", clientX: 80, clientY: 260 });
  await expect(mobile.getByRole("dialog")).toContainText("1 / 3");
  await mobile.close();
});

test("原生关闭观看室恢复滚动和背景原有的 inert 状态", async ({ page }) => {
  await page.goto("/v1");
  const content = page.locator(".site-content");
  const opener = page.getByRole("button", { name: "放大查看亮色主题截图" });
  await page.evaluate(() => { document.documentElement.style.overflow = "auto"; });
  for (const wasInert of [false, true]) {
    // Simulate an existing background lock immediately before the gallery opens.
    await opener.evaluate((button, locked) => {
      button.closest<HTMLElement>(".site-content")!.inert = locked;
      (button as HTMLButtonElement).click();
    }, wasInert);
    const dialog = page.locator("dialog");
    await expect(dialog).toHaveAttribute("open", "");
    await expect(content).toHaveJSProperty("inert", true);
    await dialog.evaluate((element) => element.close());
    await expect(dialog).toHaveCount(0);
    await expect(content).toHaveJSProperty("inert", wasInert);
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("auto");
    if (!wasInert) await expect(opener).toBeFocused();
  }
});

test("下载、源码、归档、复制与微信拦截", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  for (const path of ["/v2", "/v1"]) {
    await page.goto(path + "?wechat=1");
    await page.getByRole("button", { name: "知道了" }).click();
    const revisions = path === "/v2" ? ["v2.x", "2.0.1"] : ["v1.x", "1.0.15"];
    for (const revision of revisions) {
      await page.getByRole("button", { name: "复制 git checkout " + revision }).click();
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("git checkout " + revision);
    }
    if (path === "/v2") {
      await expect(page.locator(".stack .card")).toHaveCount(4);
      await expect(page.locator(".src-r a")).toHaveCount(4);
      await expect(page.locator('.repos a[href*="/blob/v2.x/docs/"]')).toHaveCount(2);
      await expect(page.getByRole("figure", { name: "源码快照" }).locator("code")).toContainText("git checkout 2.0.1");
      await expect(page.getByRole("link", { name: "GitHub Release 2.0.0" })).toHaveAttribute(
        "href", "https://github.com/mylxsw/aidea/releases/tag/2.0.0",
      );
      await downloadTabs(page).getByRole("tab", { name: "iOS" }).click();
      await expect(page.getByRole("button", { name: "暂无下载" })).toBeDisabled();
      await expect(page.locator("#p-ios")).toContainText("暂未上架 App Store");
      await downloadTabs(page).getByRole("tab", { name: "macOS" }).click();
    } else {
      await expect(page.locator(".arc li").filter({ hasText: "iPhone" }).locator("code"))
        .toHaveText("App Store（非中国大陆区）");
      const hrefs = await page
        .locator(".arc a")
        .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
      expect(hrefs).toEqual([
        "https://apps.apple.com/app/id6448968676",
        ...["android.apk", "macos.dmg", "win.zip"].map(
          (f) => "https://github.com/mylxsw/aidea/releases/download/1.0.15/aidea-1.0.15-" + f,
        ),
      ]);
    }
    const native = page.locator("a[data-native]:visible").first();
    await native.click();
    await expect(page.getByRole("dialog")).toHaveAccessibleName("在浏览器中打开");
    await page.keyboard.press("Escape");
    await expect(native).toBeFocused();
  }
});

test("V1 对比、单色展板与循环观看", async ({ page }) => {
  await page.goto("/v1");
  const group = page.getByRole("group", { name: "界面主题" });
  for (const label of ["暗色", "亮色", "对比"]) {
    await group.getByRole("button", { name: label }).click();
    await expect(group.getByRole("button", { name: label })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".sheet:visible")).toHaveCount(label === "对比" ? 2 : 1);
  }
  const opener = page.getByRole("button", { name: "放大查看暗色主题截图" });
  await opener.click();
  await expect(page.getByRole("dialog")).toContainText("2 / 2");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("亮色1 / 2");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
});

for (const path of ["/v2", "/v2.html", "/v1", "/v1.html"]) {
  test(path + " 直出正文、水合、SEO 与资源格式", async ({ page, request }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (["warning", "error"].includes(m.type())) errors.push(m.text());
    });
    const response = await page.goto(path);
    const html = await response!.text();
    expect(html).toMatch(/<script type="module"/);
    expect(html).toContain('<main id="top"><section');
    expect(html).toContain("data-native");
    expect(html).not.toMatch(/data:image\/|创作岛|GPT-3\.5|百川|<p[ >]/i);
    const canonical = "https://aidea.gulu.ai" + path.replace(".html", "");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    expect(
      JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!).url,
    ).toBe(canonical);
    for (const key of ["title", "description", "image"]) {
      await expect(page.locator('meta[property="og:' + key + '"]')).toHaveAttribute("content", /.+/);
      await expect(page.locator('meta[name="twitter:' + key + '"]')).toHaveAttribute("content", /.+/);
    }
    await menuButton(page).press("Enter");
    await expect(page.getByRole("menuitem").first()).toBeFocused();
    const picture = page.locator("main picture").first();
    const img = picture.locator("img");
    await expect(img).toHaveAttribute("srcset", /\.webp \d+w, .*\.webp \d+w/);
    const selected = await img.evaluate(async (el) => {
      await el.decode();
      return el.currentSrc;
    });
    expect(selected).toMatch(/\/assets\/.*\.avif$/);
    const avif = await request.get(selected);
    expect(avif.headers()["content-type"]).toBe("image/avif");
    expect((await avif.body()).byteLength).toBeLessThan(125000);
    // Exercise native fallback decoding in the same browser.
    const fallback = await picture.evaluate(async (el) => {
      el.querySelector("source")!.remove();
      const img = el.querySelector("img")!;
      await new Promise(requestAnimationFrame);
      await img.decode();
      return img.currentSrc;
    });
    expect(fallback).toMatch(/\/assets\/.*\.webp$/);
    expect(errors).toEqual([]);
  });
}

test("版本页 HTML 预加载对应的水合模块和静态依赖", async ({ page }) => {
  const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
  for (const version of ["V1", "V2"]) {
    const keys = new Set(["src/pages/" + version + "Page.tsx"]);
    for (const key of keys) {
      for (const dependency of manifest[key].imports ?? []) keys.add(dependency);
    }
    const html = readFileSync("dist/" + version.toLowerCase() + ".html", "utf8");
    const urls = await page.evaluate(markup => {
      const head = new DOMParser().parseFromString(markup, "text/html").head;
      return Array.from(head.querySelectorAll('link[rel="modulepreload"][crossorigin]'), link => link.getAttribute("href"));
    }, html);
    expect(urls.sort()).toEqual([...keys].map(key => "/" + manifest[key].file).sort());
  }
});

test("截图哈希、预算、缓存与爬虫入口", async ({ request }) => {
  const files = readdirSync("dist/assets").filter((name) => /^v[12]-.*\.(avif|webp)$/.test(name));
  expect(files).toHaveLength(21);
  for (const file of files) {
    expect(file).toMatch(/-[\w-]{8}\.(avif|webp)$/);
    expect(statSync("dist/assets/" + file).size).toBeLessThan(file.endsWith("avif") ? 125000 : 175000);
  }
  expect(readFileSync("dist/_headers", "utf8")).toMatch(
    /\/assets\/\*\s+Cache-Control: public, max-age=31536000, immutable/,
  );
  const llms = await (await request.get("/llms.txt")).text();
  for (const path of ["/v2", "/v1"]) expect(llms).toContain("(https://aidea.gulu.ai" + path + ")");
  expect(await (await request.get("/versions")).text()).toContain('href="/v2"');
  expect(await (await request.get("/faq")).text()).toContain('href="/v1"');
});

for (const [path, ua, width, file] of [
  ["/v2", "Android", 390, "v2-mobile-1080"],
  ["/v2", "Windows NT", 1440, "v2-windows-1600"],
  ["/v1", "iPhone", 390, "v1-light-1011"],
] as const) {
  test(path + " " + ua + " 冷启动只取当前截图且无布局位移", async ({ browser, baseURL }) => {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      userAgent: ua,
      deviceScaleFactor: width === 390 ? 2 : 1,
      reducedMotion: "reduce",
    });
    try {
      await page.addInitScript(() => {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if ("hadRecentInput" in entry && !entry.hadRecentInput)
              document.documentElement.dataset.shift = "true";
          }
        });
        observer.observe({ type: "layout-shift", buffered: true });
      });
      // Let the prerender paint before allowing the hydration bundle to arrive.
      let release!: () => void;
      const gate = new Promise<void>((resolve) => {
        release = resolve;
      });
      await page.route("**/assets/*.js", async (route) => {
        await gate;
        await route.continue();
      });
      await page.goto(baseURL + path, { waitUntil: "commit" });
      const shot = page.locator(path === "/v1" ? ".sheets" : ".gal");
      await expect(shot).toBeVisible();
      const before = (await shot.boundingBox())!;
      release();
      await page.waitForLoadState("networkidle");
      expect((await shot.boundingBox())!.height).toBeCloseTo(before.height, 1);
      expect(
        await page.evaluate(() =>
          performance
            .getEntriesByType("resource")
            .map((entry) => entry.name)
            .filter((url) => /\/assets\/v[12]-.*\.(webp|avif)$/.test(url) && !url.includes("-thumb-")),
        ),
      ).toEqual([expect.stringContaining("/" + file + "-")]);
      await expect(page.locator("html")).not.toHaveAttribute("data-shift", "true");
      await menuButton(page).click();
      await expect(page.getByRole("menu")).toBeVisible();
    } finally {
      await page.close();
    }
  });
}

test("完整动效下悬停预取、交叉淡入和舞台高度过渡", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/v2?theme=dark", { waitUntil: "networkidle" });
  const tabs = screenTabs(page);
  const win = tabs.getByRole("tab", { name: "Windows" });
  const macImage = page.locator("#fr-mac .shot");
  await expect(macImage).toHaveCSS("filter", "brightness(0.9)");
  await macImage.hover();
  await expect(macImage).toHaveCSS("filter", /none|brightness\(1\)/);
  const windowsAsset = page.waitForResponse((r) => /v2-windows-\d+-.*\.avif$/.test(r.url()));
  await win.hover();
  await windowsAsset;
  await expect(tabs.getByRole("tab", { name: "macOS" })).toHaveAttribute("aria-selected", "true");
  await page.locator("#th-mobile").evaluate((el) => (el as HTMLButtonElement).click());
  await expect
    .poll(() => page.locator("#gal").evaluate((el) => el.getAnimations().length))
    .toBeGreaterThan(0);
  await expect(page.locator("#fr-mac")).toHaveCSS("opacity", "0");
  await expect(page.locator("#fr-mobile")).toHaveCSS("opacity", "1");
  await expect
    .poll(() =>
      page
        .locator("#gal")
        .evaluate((el) =>
          Math.abs(el.clientHeight - el.querySelector<HTMLElement>(".fr.on")!.offsetHeight),
        ),
    )
    .toBeLessThan(1);
});

test("关闭脚本仍直出版页的图库、安装包和版本互链", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    for (const [path, title, other] of [
      ["/v2", "多模型 AI 聊天", "/v1"],
      ["/v1", "AIdea V1.0", "/v2"],
    ]) {
      await page.goto(baseURL + path);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(title);
      await expect(page.locator("main picture:visible").first()).toBeVisible();
      await expect(page.locator('.vnav a[href="' + other + '"]')).toBeVisible();
      expect(await page.locator("a[data-native]").count()).toBeGreaterThanOrEqual(3);
    }
  } finally {
    await page.close();
  }
});
