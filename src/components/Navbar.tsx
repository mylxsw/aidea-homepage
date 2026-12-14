import { useState, useEffect } from "react";
import { VersionMenu, type Version } from "./VersionMenu";

export function Navbar({ page = "home" }: { page?: "home" | Version }) {
  const home = page === "home" ? "" : "/";
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const scroll = () => setStuck(window.scrollY > 8);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  function toggleTheme() {
    const root = document.documentElement;
    const current =
      root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("aidea-theme", next);
    } catch {
      /* Storage may be disabled. */
    }
  }
  return (
    <header className={stuck ? "nav stuck" : "nav"} id="nav">
      <div className="wrap nav-in">
        <a className="brand" href={home || "#top"} aria-label="AIdea 首页">
          <img className="logo" src="/brands/aidea-168.webp" alt="" />
          <span>AIdea</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a className="nl" href={home + "#features"}>
            能力
          </a>
          <a className="nl" href={home + "#open-source"}>
            开源
          </a>
          <a className="nl" href={home + "#download"}>
            下载
          </a>
          <VersionMenu current={page === "home" ? undefined : page} />
        </nav>
        <div className="nav-end">
          <a className="ib gh" href="https://github.com/mylxsw/aidea" aria-label="GitHub">
            <svg>
              <use href="#i-github" />
            </svg>
          </a>
          <a className="ib gh" href="https://x.com/mylxsw" aria-label="X (@mylxsw)" title="X (@mylxsw)">
            <svg>
              <use href="#i-x-brand" />
            </svg>
          </a>
          <button
            className="ib"
            id="theme"
            onClick={toggleTheme}
            type="button"
            aria-label="切换深色 / 浅色"
          >
            <svg className="moon">
              <use href="#i-moon" />
            </svg>
            <svg className="sun">
              <use href="#i-sun" />
            </svg>
          </button>
          <a className="btn btn-g btn-s" href="https://app.aicode.cc/">
            Web 版
          </a>
        </div>
      </div>
    </header>
  );
}
