import { useState, useEffect } from "react";
export function Navbar() {
  const [stuck, setStuck] = useState(window.scrollY > 8);
  useEffect(() => {
    const scroll = () => setStuck(window.scrollY > 8);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);
  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("aidea-theme", theme);
    } catch {
      /* Storage may be disabled. */
    }
  }, [theme]);
  function toggleTheme() {
    const current =
      theme ??
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(current === "dark" ? "light" : "dark");
  }
  return (
    <header className={stuck ? "nav stuck" : "nav"} id="nav">
      <div className="wrap nav-in">
        <a className="brand" href="#top" aria-label="AIdea 首页">
          <svg className="logo">
            <use href="#logo" />
          </svg>
          AIdea
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#features">能力</a>
          <a href="#open-source">开源</a>
          <a href="#download">下载</a>
        </nav>
        <div className="nav-end">
          <a
            className="ib"
            href="https://github.com/mylxsw/aidea"
            aria-label="GitHub"
          >
            <svg>
              <use href="#i-github" />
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
