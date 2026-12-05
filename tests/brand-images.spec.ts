import { test, expect } from "@playwright/test";
import { createHash } from "node:crypto";

test("品牌派生图可解码，保持原图比例、颜色和透明度", async ({ page, request }) => {
  const app = "/dist/images/app.png";
  const original = await request.get(app);
  expect(createHash("sha256").update(await original.body()).digest("hex")).toBe(
    "bbbf5bc78ae5248e5a83b231efa0d41cf9e30abc8c55926c9502b6a5dc03fe71",
  );
  await page.goto("/");
  const entries: [string, string, number][] = [
    [app, "aidea-168.webp", 168], [app, "apple-touch-180.png", 180],
    [app, "favicon-32.png", 32],
    ["/brands/claude.png", "claude-116.webp", 116],
    ["/brands/doubao.png", "doubao-76.webp", 76],
    ["/brands/gemini.png", "gemini-116.webp", 116],
    ["/brands/grok.jpg", "grok-116.webp", 116],
    ["/brands/kimi.png", "kimi-116.webp", 116],
    ["/brands/minimax.png", "minimax-32.webp", 32],
    ["/brands/openrouter.png", "openrouter-116.webp", 116],
    ["/brands/qwen.png", "qwen-80.webp", 80],
  ];
  for (const [source, file, size] of entries) {
    const result = await page.evaluate(async ({ source, file, size }) => {
      async function pixels(url: string) {
        const image = new Image();
        image.src = url;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext("2d")!;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(image, 0, 0, size, size);
        return { width: image.naturalWidth, height: image.naturalHeight,
          data: ctx.getImageData(0, 0, size, size).data };
      }
      const ref = await pixels(source);
      const actual = await pixels("/brands/" + file);
      let maxDelta = 0;
      for (let i = 0; i < ref.data.length; i += 4) {
        const alpha = ref.data[i + 3] / 255;
        for (let c = 0; c < 4; c++) {
          const weight = c === 3 ? 1 : alpha;
          maxDelta = Math.max(maxDelta, Math.abs(ref.data[i+c] - actual.data[i+c]) * weight);
        }
      }
      return { width: actual.width, height: actual.height, sourceSize: ref.width, maxDelta };
    }, { source, file, size });
    expect(result.width, file).toBe(size);
    expect(result.height, file).toBe(size);
    expect(result.sourceSize, file).toBeGreaterThanOrEqual(size);
    expect(result.maxDelta, file).toBeLessThanOrEqual(2);
  }
});

test("首页图片体积预算及兼容页面图标", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".grid-m")).toBeAttached();
  const sizes = await page.evaluate(async () => {
    const images = Array.from(document.images);
    await Promise.all(images.map(image => image.decode()));
    const urls = [...new Set(images.map(image => image.currentSrc))];
    return urls.map(url => {
      const [resource] = performance.getEntriesByName(url) as PerformanceResourceTiming[];
      return resource.decodedBodySize;
    });
  });
  // Measure decoded file bytes so this budget also applies without CDN compression.
  expect(sizes).toHaveLength(12);
  expect(Math.min(...sizes)).toBeGreaterThan(0);
  expect(sizes.reduce((sum, n) => sum + n, 0)).toBeLessThan(63000);
  for (const url of ["/", "/privacy-policy.html", "/terms-user.html", "/zhihuiguo.html"]) {
    await page.goto(url);
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "/brands/favicon-32.png");
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("href", "/brands/apple-touch-180.png");
  }
});

test.describe("3× 图位", () => {
  test.use({ deviceScaleFactor: 3 });
  test("桌面和移动菜单复用首页图片并覆盖实际显示尺寸", async ({ page }) => {
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      const stage = page.locator(".stage");
      await stage.locator(".pk:visible").first().click();
      const menu = stage.locator(".picker.open .menu");
      await expect(menu.getByRole("option")).toHaveCount(10);
      await menu.getByRole("option", { name: /Gemini/ }).click();
      await expect(stage.locator(".pk:visible").first()).toContainText("Gemini");
      const undersized = await page.evaluate(async () => {
        const shortfalls: string[] = [];
        for (const img of document.images) {
          await img.decode();
          if (!img.offsetWidth || img.currentSrc.endsWith(".svg")) continue;
          const padding = parseFloat(getComputedStyle(img).paddingLeft) * 2;
          const scale = img.closest(".mt") ? 1.06 : 1;
          const target = Math.ceil((img.offsetWidth - padding) * scale * devicePixelRatio);
          const file = new URL(img.currentSrc).pathname.split("/").pop()!;
          // These three upstream sources are smaller than the largest grid cell at 3×.
          const nativeSizes: Record<string, number> = {
            "doubao-76.webp": 76, "qwen-80.webp": 80, "minimax-32.webp": 32,
          };
          if (img.naturalWidth < Math.min(target, nativeSizes[file] ?? Infinity)) shortfalls.push(file);
        }
        return shortfalls;
      });
      expect(undersized).toEqual([]);
    }
  });
});
