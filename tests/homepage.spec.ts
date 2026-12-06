import { test, expect } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
test("模型能力与双视角共享状态", async ({ page }) => {
  await page.goto("/");
  const win = page.locator(".win"),
    phone = page.locator(".phone");
  for (const [name, search] of [
    ["GLM", true],
    ["豆包", true],
  ] as const) {
    await win.locator(".pk").click();
    await win.getByRole("option", { name: new RegExp(name) }).click();
    await expect(win.getByRole("button", { name: "深度思考" })).toBeEnabled();
    await expect(win.locator("[data-cap=search]")).toHaveAttribute(
      "aria-pressed",
      String(search),
    );
  }
  await win.getByRole("button", { name: "工具", exact: true }).click();
  await page.getByRole("button", { name: "移动" }).click();
  await expect(win).toHaveAttribute("inert", "");
  await expect(phone.locator(".pk")).toHaveText("豆包");
  await expect(phone.locator("[data-cap=tools]")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
});
test("流水线、记忆编辑删除恢复与角色模型", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /比较酒店/ }).click();
  await expect(page.locator(".pd.on")).toContainText("新宿");
  const row = page.locator(".mr").first();
  await row.hover();
  await row.getByLabel("编辑", { exact: true }).click();
  await row.getByRole("textbox").fill("周报先给结论");
  await row.getByRole("textbox").press("Enter");
  await row.hover();
  await row.getByLabel("删除").click();
  await expect(row).toHaveAttribute("inert", "");
  await page.getByLabel("恢复").click();
  await expect(row).not.toHaveAttribute("inert", "");
  await expect(row.locator("p")).toHaveText("周报先给结论");
  await page.getByRole("button", { name: "代码审查" }).click();
  await expect(page.locator(".mt.on")).toHaveText("DeepSeek");
});
test("平台键盘切换与微信拦截", async ({ page }) => {
  await page.goto("/?wechat=1");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  const windows = page.getByRole("tab", { name: "Windows" });
  await windows.click();
  await windows.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Android" })).toBeFocused();
  const panel = page.getByRole("tabpanel");
  await expect(panel).toContainText("aidea-2.0.0-1-android.apk");
  await panel.getByRole("link").click();
  await page.getByRole("button", { name: "知道了" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(panel.getByRole("link")).toBeFocused();
  await page.getByRole("tab", { name: "Web", exact: true }).click();
  await expect(panel.getByRole("link")).toHaveAttribute(
    "href",
    "https://app.aicode.cc/",
  );
});
test("兼容文件在原路径按字节提供", async ({ request }) => {
  for (const path of [
    ".well-known/apple-app-site-association",
    "privacy-policy.html",
    "terms-user.html",
    "zhihuiguo.html",
  ]) {
    expect(readFileSync("dist/" + path)).toEqual(
      readFileSync("public/" + path),
    );
    const response = await request.get("/" + path);
    expect(response.ok()).toBeTruthy();
    expect(await response.body()).toEqual(readFileSync("public/" + path));
  }
});

test("官网构建排除独立下载站，提供 V1 归档入口和备案链接", async ({ page }) => {
  expect(existsSync("dist/app-download")).toBe(false);
  await page.goto("/");
  await expect(page.getByRole("link", { name: "V1 旧版" })).toHaveAttribute(
    "href",
    "/v1",
  );
  await expect(
    page
      .getByRole("contentinfo")
      .getByRole("link", { name: "鲁ICP备14009006号-1" }),
  ).toHaveAttribute("href", "https://beian.miit.gov.cn/");
});

test("主题预览保留原偏好，点击切换才保存", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("aidea-theme", "light"));
  await page.goto("/?theme=dark");
  const preference = () =>
    page.evaluate(() => localStorage.getItem("aidea-theme"));
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await preference()).toBe("light");
  const toggle = page.getByRole("button", { name: "切换深色 / 浅色" });
  await toggle.click();
  await toggle.click();
  expect(await preference()).toBe("dark");
});

test("模型菜单键盘移动、取消和选择", async ({ page }) => {
  await page.goto("/");
  const desktop = page.getByRole("region", { name: "AIdea V3 桌面端预览" });
  const trigger = desktop.getByRole("button", { name: "Claude" });
  await trigger.press("Enter");
  const options = desktop.getByRole("option");
  await expect(options.first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(options.nth(1)).toBeFocused();
  await page.keyboard.press("End");
  await expect(options.last()).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(options.nth(-2)).toBeFocused();
  await page.keyboard.press("Home");
  await expect(options.first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.press("Space");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(desktop.getByRole("button", { name: "GPT" })).toBeFocused();
});

test("记忆拒绝空白并支持取消编辑", async ({ page }) => {
  await page.goto("/");
  const row = page.locator(".mr").first();
  const original = await row.locator("p").innerText();
  for (const [draft, key] of [
    ["   ", "Enter"],
    ["取消这次修改", "Escape"],
  ]) {
    await row.hover();
    await row.getByRole("button", { name: "编辑" }).click();
    const input = row.getByRole("textbox");
    await input.fill(draft);
    await input.press(key);
    await expect(row.locator("p")).toHaveText(original);
  }
});

test("平台首尾键选中面板并移动焦点", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Web", exact: true }).press("End");
  await expect(page.getByRole("tab", { name: "iOS" })).toBeFocused();
  await expect(
    page.getByRole("tabpanel").getByRole("button", { name: "暂无下载" }),
  ).toBeDisabled();
  await page.keyboard.press("Home");
  await expect(page.getByRole("tab", { name: "macOS" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("macos.dmg");
});

test("移动端模型菜单使用可加载的本地图标和系列名", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".phone .pk").click();
  const menu = page.locator(".phone [role=listbox]");
  await expect(menu.getByRole("option")).toHaveCount(10);
  for (const [family, vendor] of [["GPT", "OpenAI"], ["GLM", "智谱 Z.AI"]]) {
    const option = menu.getByRole("option", { name: new RegExp(family + ".*" + vendor) });
    await expect(option.locator("img")).toHaveAttribute("title", vendor + " 厂商标识");
  }
  for (const [name, file] of [["GPT", "openai.svg"], ["GLM", "z-ai.svg"], ["豆包", "doubao.png"], ["DeepSeek", "deepseek.svg"], ["Grok", "grok-116.webp"]]) {
    const mark = menu.getByRole("option", { name: new RegExp(name) }).locator("img");
    await expect(mark).toHaveAttribute("src", "/brands/" + file);
    expect(await mark.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
  await menu.getByRole("option", { name: /豆包/ }).click();
  await expect(page.locator(".phone .a-head img")).toHaveAttribute("src", "/brands/doubao.png");
  for (const rel of ["icon", "apple-touch-icon"]) {
    await expect(page.locator('link[rel="' + rel + '"]')).toHaveAttribute("href", rel === "icon" ? "/brands/favicon-32.png" : "/brands/apple-touch-180.png");
  }
});

test("复制部署命令包括启动前的配置步骤", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "复制命令" }).click();
  await expect(page.locator("#open-source")).toContainText("Docker 默认部署 V2.0");
  await expect(page.locator("#open-source").getByText("MIT", { exact: true })).toBeVisible();
  const commands = await page.evaluate(() => navigator.clipboard.readText());
  expect(commands.split("\n").slice(-2)).toEqual(["vi etc/config.yaml", "docker compose up -d"]);
  expect((await page.locator(".term pre").innerText()).replace(/^\$ /gm, "").trim()).toBe(commands);
});

test("直接请求 favicon.ico 返回可解码的 AIdea 图标", async ({ request, page }) => {
  const response = await request.get("/favicon.ico");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^image\//);
  expect(await response.body()).toEqual(readFileSync("public/favicon.ico"));
  await page.goto("/");
  const width = await page.evaluate(async () => {
    const image = new Image();
    image.src = "/favicon.ico";
    await image.decode();
    return image.naturalWidth;
  });
  expect(width).toBe(32);
});

test("桌面和移动首屏同时显示 V3 开发状态与 V2.0 下载入口", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const hero = page.locator(".hero-copy");
    const status = hero.getByText("V3 · 开发中", { exact: true });
    const download = hero.getByRole("link", { name: "下载 V2.0", exact: true });
    for (const item of [status, download]) {
      await expect(item).toBeVisible();
      await expect(item).toBeInViewport({ ratio: 1 });
    }
    await expect(download).toHaveAttribute("href", "#download");
  }
});
