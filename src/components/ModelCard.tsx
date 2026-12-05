import { Reveal } from "./Reveal";
import { useState } from "react";
import { models } from "../data/models";
export function ModelCard() {
  const [role, setRole] = useState("claude");
  return (
    <Reveal as="article" className="card c-models">
      <div className="mdl-l">
        <header className="c-h">
          <h3>主流模型自由切换</h3>
        </header>
        <div className="roles" role="tablist" aria-label="角色">
          <button
            className="role"
            type="button"
            role="tab"
            aria-selected={role === "claude"}
            onClick={() => setRole("claude")}
          >
            <i
              className="r-ic"
              style={{ "--c": "#E0814F" } as React.CSSProperties}
            >
              <svg>
                <use href="#i-pen" />
              </svg>
            </i>
            论文润色
            <span className="to">
              <svg className="mlogo">
                <use href="#m-claude" />
              </svg>
            </span>
          </button>
          <button
            className="role"
            type="button"
            role="tab"
            aria-selected={role === "deepseek"}
            onClick={() => setRole("deepseek")}
          >
            <i
              className="r-ic"
              style={{ "--c": "#5B6CF0" } as React.CSSProperties}
            >
              <svg>
                <use href="#i-code" />
              </svg>
            </i>
            代码审查
            <span className="to">
              <svg className="mlogo">
                <use href="#m-deepseek" />
              </svg>
            </span>
          </button>
          <button
            className="role"
            type="button"
            role="tab"
            aria-selected={role === "gpt"}
            onClick={() => setRole("gpt")}
          >
            <i
              className="r-ic"
              style={{ "--c": "#14A37F" } as React.CSSProperties}
            >
              <svg>
                <use href="#i-voice" />
              </svg>
            </i>
            英语陪练
            <span className="to">
              <svg className="mlogo">
                <use href="#m-gpt" />
              </svg>
            </span>
          </button>
          <button
            className="role"
            type="button"
            role="tab"
            aria-selected={role === "kimi"}
            onClick={() => setRole("kimi")}
          >
            <i
              className="r-ic"
              style={{ "--c": "#8B5CF6" } as React.CSSProperties}
            >
              <svg>
                <use href="#i-plane" />
              </svg>
            </i>
            行程管家
            <span className="to">
              <svg className="mlogo">
                <use href="#m-kimi" />
              </svg>
            </span>
          </button>
        </div>
      </div>
      <div className="grid-m">
        {[
          ...models,
          { id: "openrouter", name: "OpenRouter" },
          { id: "custom", name: "自定义兼容接口" },
        ].map((m) => (
          <div
            key={m.id}
            className={
              "mt" +
              (m.id === role ? " on" : "") +
              (m.id === "custom" ? " cu" : "")
            }
          >
            <svg className="mlogo">
              <use href={"#m-" + m.id} />
            </svg>
            {m.name}
          </div>
        ))}{" "}
      </div>
    </Reveal>
  );
}
