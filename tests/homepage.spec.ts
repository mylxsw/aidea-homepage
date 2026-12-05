import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
test("模型能力与双视角共享状态", async ({ page }) => {
  await page.goto("/");
  const win = page.locator(".win"),
    phone = page.locator(".phone");
  for (const [name, search] of [
    ["GLM", false],
    ["豆包", true],
  ] as const) {
    await win.locator(".pk").click();
    await win.getByRole("option", { name: new RegExp(name) }).click();
    await expect(win.getByRole("button", { name: "深度思考" })).toBeDisabled();
    await expect(win.locator("[data-cap=search]")).toHaveAttribute(
      "aria-pressed",
      String(search),
    );
  }
  await win.getByRole("button", { name: "工具", exact: true }).click();
  await page.getByRole("tab", { name: "移动" }).click();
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
  await page.getByRole("tab", { name: "代码审查" }).click();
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
    const response = await request.get("/" + path);
    expect(response.ok()).toBeTruthy();
    expect(await response.body()).toEqual(readFileSync("public/" + path));
  }
});
