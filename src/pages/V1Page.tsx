import { useEffect, useRef, useState } from "react";
import { SiteLayout } from "../components/SiteLayout";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { useLightbox } from "../components/Lightbox";
import { ScreenPicture } from "../components/ScreenPicture";
import { ZoomHint } from "../components/ZoomHint";
import { screens } from "../data/v1-screens";
import { v2Url } from "../data/platforms";
import { CheckoutCommand } from "./CheckoutCommand";
import { VersionSwitch } from "./VersionSwitch";
import "../styles/version-pages.css";
import "../styles/v1.css";

const modes = [
  { id: "both", label: "对比", icon: "cols" },
  { id: "light", label: "亮色", icon: "sun" },
  { id: "dark", label: "暗色", icon: "moon" },
];
const release = "https://github.com/mylxsw/aidea/releases/download/1.0.15/";
const packages = [
  { name: "iPhone", icon: "phone", file: "App Store（非中国大陆区）", href: "https://apps.apple.com/app/id6448968676" },
  ...[
    ["Android", "android", "android.apk"],
    ["macOS", "apple", "macos.dmg"],
    ["Windows", "win", "win.zip"],
  ].map(([name, icon, suffix]) => {
    const file = "aidea-1.0.15-" + suffix;
    return { name, icon, file, href: release + file };
  }),
];
function ArchiveGallery() {
  const [mode, setMode] = useState("auto");
  useEffect(() => setMode(matchMedia("(max-width: 700px)").matches ? "light" : "both"), []);
  const sheets = useRef<HTMLDivElement>(null);
  const lightbox = useLightbox(screens);
  const single = "(max-width: 700px) calc(100vw - 32px), (max-width: 768px) calc(100vw - 48px), 720px";
  const pair = "(max-width: 1180px) calc((100vw - 72px) / 2), 554px";
  const sizes =
    mode === "auto"
      ? "(max-width: 700px) calc(100vw - 32px), " + pair
      : mode === "both"
        ? "(max-width: 700px) calc((100vw - 44px) / 2), " + pair
        : single;
  return (
    <div className="wrap vg">
      <div id="vseg" className="seg" role="group" aria-label="界面主题">
        {modes.map((m) => (
          <button
            key={m.id}
            data-mode={m.id}
            aria-pressed={(mode === "auto" ? "both" : mode) === m.id}
            onClick={() => {
              if (m.id === mode) return;
              setMode(m.id);
              if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
                sheets.current?.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 200 });
              }
            }}
          >
            <Icon name={m.icon} />
            {m.label}
          </button>
        ))}
      </div>
      <div id="sheets" className="sheets" ref={sheets} data-mode={mode}>
        {screens.map((shot, i) => (
          <button
            key={shot.label}
            className={"sheet " + (i ? "im-v1d" : "im-v1l")}
            aria-label={"放大查看" + shot.label + "主题截图"}
            onClick={(e) => lightbox.open(i, e.currentTarget)}
          >
            {(mode === "auto" || mode === "both" || mode === modes[i + 1].id) && (
              <ScreenPicture shot={shot} sizes={sizes} priority lazy={i === 1 && mode === "auto"} />
            )}
            <ZoomHint />
          </button>
        ))}
      </div>
      {lightbox.overlay}
    </div>
  );
}

export function V1Page() {
  return (
    <SiteLayout page="v1">
      <section className="hero arch">
        <div className="wrap hero-copy">
          <span className="state arch">
            <i className="da" />
            V1.0 · 已归档
          </span>
          <h1>
            AIdea V1.0
            <br />
            <span className="t">2023 – 2024</span>
          </h1>
          <a className="lead" href={v2Url}>
            <i className="dv" />
            现行版本 V2.0
            <Icon name="go" />
          </a>
        </div>
        <ArchiveGallery />
      </section>
      <section className="sec" id="download">
        <div className="wrap">
          <Reveal as="h2" className="h2">
            归档下载
          </Reveal>
          <Reveal className="arc-grid">
            <ul className="card arc" aria-label="V1.0 安装包">
              {packages.map((p) => (
                <li key={p.name}>
                  <span className="arc-ic">
                    <Icon name={p.icon} />
                  </span>
                  <b>{p.name}</b>
                  <code>{p.file}</code>
                  <a className="btn btn-g btn-s" data-native="" href={p.href}>
                    <Icon name={p.icon === "phone" ? "ext" : "down"} />
                    {p.icon === "phone" ? "打开" : "下载"}
                  </a>
                </li>
              ))}
            </ul>
            <div className="card arc-src">
              <div className="cmds">
                <CheckoutCommand revision="v1.x" />
                <CheckoutCommand revision="1.0.15" />
              </div>
              <ul className="arc-links" aria-label="V1.0 源码">
                {[
                  ["aidea/tree/v1.x", "mylxsw/", "aidea", "v1.x"],
                  ["aidea/releases/tag/1.0.15", "Release ", "1.0.15", ""],
                  ["aidea-server/releases", "mylxsw/", "aidea-server", "Releases"],
                ].map(([path, prefix, name, tag]) => (
                  <li key={path}>
                    <a href={"https://github.com/mylxsw/" + path}>
                      <Icon name="github" />
                      <span>
                        {prefix}
                        <b>{name}</b>
                      </span>
                      {tag && <em>{tag}</em>}
                      <Icon name="ext" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <VersionSwitch page="v1" />
    </SiteLayout>
  );
}
