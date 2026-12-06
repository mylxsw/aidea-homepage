export const webUrl = "https://app.aicode.cc/";
export const v1Url = "https://aidea.aicode.cc/v1.html";
export const releaseUrl = "https://github.com/mylxsw/aidea/releases/tag/2.0.0";
const releaseAssets = "https://github.com/mylxsw/aidea/releases/download/2.0.0/";

export const platforms = [
  {
    id: "mac",
    name: "macOS",
    icon: "apple",
    file: "aidea-2.0.0-1-macos.dmg",
    href: releaseAssets + "aidea-2.0.0-1-macos.dmg",
  },
  {
    id: "win",
    name: "Windows",
    icon: "win",
    file: "aidea-2.0.0-1-win.zip",
    href: releaseAssets + "aidea-2.0.0-1-win.zip",
  },
  {
    id: "android",
    name: "Android",
    icon: "android",
    file: "aidea-2.0.0-1-android.apk",
    href: releaseAssets + "aidea-2.0.0-1-android.apk",
  },
  { id: "web", name: "Web", icon: "globe", file: "app.aicode.cc", href: webUrl },
  { id: "ios", name: "iOS", icon: "phone", file: "V2.0 · iOS", href: null },
];

export function detectPlatform() {
  const ua = navigator.userAgent;
  if (
    /iPhone|iPad|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  )
    return "ios";
  if (/Android/.test(ua)) return "android";
  if (/Mac/.test(ua)) return "mac";
  if (/Win/.test(ua)) return "win";
  return "web";
}
