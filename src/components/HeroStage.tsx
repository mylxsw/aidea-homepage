import { useState, useRef, useLayoutEffect, type CSSProperties } from "react";
import { ModelPicker } from "./ModelPicker";
import { AgentWorkspace } from "./AgentWorkspace";
import { useWorkspace } from "./useWorkspace";
export function HeroStage() {
  const state = useWorkspace();
  const stage = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [choice, setChoice] = useState<"mobile" | "desktop" | null>(null);
  useLayoutEffect(() => {
    const el = stage.current!;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const mode = choice ?? (width !== null && width < 620 ? "mobile" : "desktop");
  const scale = width === null ? undefined : {
    "--s": Math.min(1, width / 1120),
    "--ps": Math.min(1, width / 352),
  } as CSSProperties;
  const stageClass = [
    "stage",
    state.generating ? "gen" : "",
    ...Object.entries(state.enabled)
      .filter(([, on]) => !on)
      .map(([key]) => "no-" + key),
  ].join(" ");
  return (
    <section className="hero">
      <div className="wrap hero-copy">
        <span className="state">
          <i className="dp"></i>V3 · 开发中
        </span>
        <h1>
          你的个人 AI Agent
          <br />
          <span>开源，归你所有</span>
        </h1>
        <div className="cta">
          <a className="btn btn-p" href="https://github.com/mylxsw/aidea">
            <svg>
              <use href="#i-github" />
            </svg>
            关注 V3 进度
          </a>
          <a className="btn btn-g" href="#download">
            下载 V2.0
          </a>
        </div>
      </div>

      <div className="wrap">
        <div
          ref={stage}
          className={stageClass}
          id="stage"
          data-mode={mode}
          style={scale}
        >
          <div
            className="win"
            inert={mode !== "desktop"}
            role="region"
            aria-label="AIdea V3 桌面端预览"
          >
            <aside className="side">
              <div className="side-top">
                <span className="lights">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span className="ib">
                  <svg>
                    <use href="#i-sidebar" />
                  </svg>
                </span>
              </div>
              <span className="side-new">
                <svg>
                  <use href="#i-compose" />
                </svg>
                新对话<kbd>⌘N</kbd>
              </span>
              <nav className="side-nav">
                <a className="on">
                  <svg>
                    <use href="#i-chat" />
                  </svg>
                  对话
                </a>
                <a>
                  <svg>
                    <use href="#i-memory" />
                  </svg>
                  记忆
                </a>
                <a>
                  <svg>
                    <use href="#i-tool" />
                  </svg>
                  工具
                </a>
                <a>
                  <svg>
                    <use href="#i-role" />
                  </svg>
                  角色
                </a>
              </nav>
              <div className="side-list">
                <a className="on">第 49 周周报</a>
                <a>东京出差安排</a>
                <a>Q4 竞品调研</a>
                <a>论文第三章润色</a>
                <a>家庭月度账单</a>
              </div>
              <div className="side-me">
                <i className="avatar"></i>个人空间
                <span className="ib">
                  <svg>
                    <use href="#i-sliders" />
                  </svg>
                </span>
              </div>
            </aside>
            <div className="main">
              <div className="bar">
                <ModelPicker state={state} />
                <div className="bar-end">
                  <span className="tag">V3 演示</span>
                  <span className="ib">
                    <svg>
                      <use href="#i-share" />
                    </svg>
                  </span>
                  <span className="ib">
                    <svg>
                      <use href="#i-more" />
                    </svg>
                  </span>
                </div>
              </div>
              <AgentWorkspace state={state} />
            </div>
          </div>

          <div
            className="phone"
            inert={mode !== "mobile"}
            role="region"
            aria-label="AIdea V3 移动端预览"
          >
            <div className="ph-screen">
              <i className="island"></i>
              <div className="ph-status">
                <span>9:41</span>
                <span className="ph-sys">
                  <svg viewBox="0 0 18 12" style={{ width: "17px" }}>
                    <path d="M1 8.5h2.6V11H1zM5.4 6.3H8V11H5.4zM9.8 3.9h2.6V11H9.8zM14.2 1.4h2.6V11h-2.6z" />
                  </svg>
                  <svg viewBox="0 0 16 12" style={{ width: "15px" }}>
                    <path d="M8 2.3c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .5C5.2.5 2.7 1.6.8 3.4L2 4.7a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.6 6.6 0 0 0 8 4.1c-1.8 0-3.4.7-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3zM8 9.6l1.9-2a2.8 2.8 0 0 0-3.8 0z" />
                  </svg>
                  <i className="batt"></i>
                </span>
              </div>
              <div className="ph-bar">
                <span className="ib">
                  <svg>
                    <use href="#i-menu" />
                  </svg>
                </span>
                <ModelPicker state={state} />
                <span className="ib">
                  <svg>
                    <use href="#i-compose" />
                  </svg>
                </span>
              </div>
              <AgentWorkspace state={state} mobile />
              <i className="home"></i>
            </div>
          </div>
        </div>

        <div className="seg" role="group" aria-label="预览视角">
          <button
            type="button"
            aria-pressed={mode === "desktop"}
            onClick={() => setChoice("desktop")}
          >
            <svg>
              <use href="#i-monitor" />
            </svg>
            桌面
          </button>
          <button
            type="button"
            aria-pressed={mode === "mobile"}
            onClick={() => setChoice("mobile")}
          >
            <svg>
              <use href="#i-phone" />
            </svg>
            移动
          </button>
        </div>
      </div>
    </section>
  );
}
