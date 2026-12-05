import { Reveal } from "./Reveal";
import { useState } from "react";
import { platforms, detectPlatform } from "../data/platforms";
export function DownloadSection({
  wechat,
  onGuide,
}: {
  wechat: boolean;
  onGuide: (trigger: HTMLAnchorElement) => void;
}) {
  const [os, setOS] = useState(detectPlatform);
  return (
    <section className="sec" id="download">
      <div className="wrap dl">
        <Reveal as="div" className="dl-head">
          <h2 className="h2">V2.0 现行版</h2>
          <span className="state">
            <i className="dp"></i>V3 开发中
          </span>
        </Reveal>
        <Reveal as="div" className="">
          <div className="tabs" role="tablist" aria-label="平台">
            {platforms.map((p, i) => (
              <button
                key={p.id}
                className="tab"
                role="tab"
                aria-label={p.name}
                aria-selected={p.id === os}
                tabIndex={p.id === os ? 0 : -1}
                id={"t-" + p.id}
                aria-controls={"p-" + p.id}
                onClick={() => setOS(p.id)}
                onKeyDown={(e) => {
                  const last = platforms.length - 1;
                  const destinations: Record<string, number> = {
                    Home: 0,
                    End: last,
                    ArrowRight: i === last ? 0 : i + 1,
                    ArrowLeft: i === 0 ? last : i - 1,
                  };
                  const index = destinations[e.key];
                  if (index === undefined) return;
                  e.preventDefault();
                  const next = platforms[index].id;
                  setOS(next);
                  document.getElementById("t-" + next)?.focus();
                }}
              >
                <svg>
                  <use href={"#i-" + p.icon} />
                </svg>
                <span>{p.name}</span>
              </button>
            ))}
          </div>
          {platforms.map((p) => (
            <div
              key={p.id}
              className="pnl"
              role="tabpanel"
              id={"p-" + p.id}
              aria-labelledby={"t-" + p.id}
              hidden={os !== p.id}
            >
              <span className="app-ic">
                <svg className="logo">
                  <use href="#logo" />
                </svg>
              </span>
              <code>{p.file}</code>
              {p.id === "ios" ? (
                <button type="button" className="btn" disabled>
                  即将发布
                </button>
              ) : (
                <a
                  className="btn btn-p"
                  href={
                    p.id === "web"
                      ? "https://app.aicode.cc/"
                      : "https://github.com/mylxsw/aidea/releases/download/2.0.0/" +
                        p.file
                  }
                  onClick={(e) => {
                    if (p.id !== "web" && wechat) {
                      e.preventDefault();
                      onGuide(e.currentTarget);
                    }
                  }}
                >
                  <svg>
                    <use href={p.id === "web" ? "#i-ext" : "#i-down"} />
                  </svg>
                  {p.id === "web" ? "打开" : "下载"}
                </a>
              )}
            </div>
          ))}
          <div className="dl-more">
            <a href="https://github.com/mylxsw/aidea/releases/tag/2.0.0">
              GitHub Releases
              <svg>
                <use href="#i-ext" />
              </svg>
            </a>
            <a href="https://aidea.aicode.cc/v1.html">
              V1 旧版
              <svg>
                <use href="#i-ext" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
