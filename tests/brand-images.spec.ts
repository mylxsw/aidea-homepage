import { test, expect } from "@playwright/test";
import { createHash } from "node:crypto";

import assets from "./fixtures/brand-images.json" with { type: "json" };

test("品牌原件与候选文件保持已审查字节，透明度、颜色及轮廓一致", async ({ page, request }) => {
  await page.goto("/");
  // Pin the entire official PNG, including its embedded Display P3 profile.
  const doubao = await request.get("/brands/doubao.png");
  expect(createHash("sha256").update(await doubao.body()).digest("hex")).toBe(
    "a8dfeb4bda3ac5fd75e91af410996dbfb46a395a79a830079d2f42dcb45baecb",
  );
  for (const { source, sourceSHA256, file, sha256, size } of assets) {
    const derivative = "/brands/" + file;
    for (const [url, digest] of [[source, sourceSHA256], [derivative, sha256]]) {
      const response = await request.get(url);
      expect(response.ok(), url).toBe(true);
      expect(createHash("sha256").update(await response.body()).digest("hex"), url).toBe(digest);
    }

    const result = await page.evaluate(async ({ source, derivative }) => {
      // Read native sRGB pixels. Both images are integrated over the same 16×16
      // grid in JS; the browser never chooses a resize kernel.
      async function sample(url: string) {
        const image = new Image();
        image.src = url;
        await image.decode();
        const width = image.naturalWidth;
        const height = image.naturalHeight;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d", { colorSpace: "srgb" })!;
        ctx.drawImage(image, 0, 0);
        const pixels = ctx.getImageData(0, 0, width, height).data;
        const cells: number[][] = [];
        const grid = 16;
        const area = width * height / (grid * grid);
        for (let row = 0; row < grid; row++) {
          const top = row * height / grid, bottom = (row + 1) * height / grid;
          for (let col = 0; col < grid; col++) {
            const left = col * width / grid, right = (col + 1) * width / grid;
            const cell = [0, 0, 0, 0];
            for (let y = Math.floor(top); y < bottom; y++) {
              const dy = Math.min(y + 1, bottom) - Math.max(y, top);
              for (let x = Math.floor(left); x < right; x++) {
                const dx = Math.min(x + 1, right) - Math.max(x, left);
                const weight = dx * dy / area;
                const i = (y * width + x) * 4;
                const alpha = pixels[i + 3];
                for (let c = 0; c < 3; c++) cell[c] += weight * pixels[i + c] * alpha / 255;
                cell[3] += weight * alpha;
              }
            }
            cells.push(cell);
          }
        }
        return { width, height, cells };
      }
      const ref = await sample(source);
      const actual = await sample(derivative);
      const channelErrors = [0, 0, 0];
      let alphaSquared = 0, luminanceSquared = 0;
      for (const [i, cell] of actual.cells.entries()) {
        const diff = cell.map((value, c) => value - ref.cells[i][c]);
        for (let c = 0; c < 3; c++) channelErrors[c] += Math.abs(diff[c]);
        alphaSquared += diff[3] ** 2;
        const luminance = 0.2126 * diff[0] + 0.7152 * diff[1] + 0.0722 * diff[2];
        luminanceSquared += luminance ** 2;
      }
      const count = actual.cells.length;
      return {
        width: actual.width, height: actual.height, sourceSize: ref.width,
        alphaRms: Math.sqrt(alphaSquared / count),
        colorMae: Math.max(...channelErrors) / count,
        luminanceRms: Math.sqrt(luminanceSquared / count),
      };
    }, { source, derivative });
    expect(result.width, file).toBe(size);
    expect(result.height, file).toBe(size);
    expect(result.sourceSize, file).toBeGreaterThanOrEqual(size);
    expect(result.alphaRms, file).toBeLessThan(2);
    expect(result.colorMae, file).toBeLessThan(2);
    expect(result.luminanceRms, file).toBeLessThan(2);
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
            "doubao.png": 76, "qwen-80.webp": 80, "minimax-32.webp": 32,
          };
          if (img.naturalWidth < Math.min(target, nativeSizes[file] ?? Infinity)) shortfalls.push(file);
        }
        return shortfalls;
      });
      expect(undersized).toEqual([]);
    }
  });
});
