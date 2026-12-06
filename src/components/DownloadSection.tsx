import { Reveal } from "./Reveal";
import { useEffect, useState } from "react";
import { platforms, detectPlatform, releaseUrl, v1Url, v2Url } from "../data/platforms";
export function DownloadSection({ detail = false }: { detail?: boolean }) {
  const [os, setOS] = useState("web");
  useEffect(() => setOS(detectPlatform()), []);
  return (
    <section className="sec" id="download">
      <div className="wrap dl">
        <Reveal as="div" className="dl-head">
          <h2 className="h2">{detail ? "下载 V2.0" : <a href={v2Url}>V2.0 现行版</a>}</h2>
          {!detail && (
            <span className="state">
              <i className="dp"></i>V3 开发中
            </span>
          )}
        </Reveal>
        <Reveal as="div" className="">
          <div id="dl-tabs" className="tabs" role="tablist" aria-label="平台">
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
                <img className="logo" src="/brands/aidea-168.webp" alt="" />
              </span>
              <code>{p.file}</code>
              {!p.href ? (
                <button type="button" className="btn" disabled>
                  {detail ? "即将发布" : "暂无下载"}
                </button>
              ) : (
                <a className="btn btn-p" href={p.href} data-native={p.id === "web" ? undefined : ""}>
                  <svg>
                    <use href={p.id === "web" ? "#i-ext" : "#i-down"} />
                  </svg>
                  {p.id === "web" ? "打开" : "下载"}
                </a>
              )}
            </div>
          ))}
          <div className="dl-more">
            {!detail && <a href="/download">所有平台与安装说明</a>}
            <a href={releaseUrl}>
              {detail ? "GitHub Release 2.0.0" : "GitHub Releases"}
              <svg>
                <use href="#i-ext" />
              </svg>
            </a>
            {!detail && (
              <>
                <a href={v2Url}>V2.0 详情</a>
                <a href={v1Url}>V1 旧版</a>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
