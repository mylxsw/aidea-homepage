import { Reveal } from "./Reveal";
import { useState, useEffect, useRef } from "react";
export function OpenSourceSection() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    const commands = "git clone https://github.com/mylxsw/aidea-docker.git\ncd aidea-docker\ndocker compose up -d";
    try {
      await navigator.clipboard.writeText(commands);
    } catch {
      // Older browsers and HTTP previews expose only the synchronous copy event.
      const write = (event: ClipboardEvent) => {
        event.clipboardData?.setData("text/plain", commands);
        event.preventDefault();
      };
      document.addEventListener("copy", write);
      try {
        if (!document.execCommand("copy")) return;
      } finally {
        document.removeEventListener("copy", write);
      }
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }
  return (
    <section className="sec" id="open-source">
      <div className="wrap">
        <Reveal as="div" className="oss">
          <div>
            <h2 className="h2">
              一条命令
              <br />
              私有部署
            </h2>
            <ul className="repos">
              <li>
                <a href="https://github.com/mylxsw/aidea">
                  <svg>
                    <use href="#i-github" />
                  </svg>
                  <span>
                    mylxsw/<b>aidea</b>
                  </span>
                  <svg>
                    <use href="#i-ext" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://github.com/mylxsw/aidea-server">
                  <svg>
                    <use href="#i-github" />
                  </svg>
                  <span>
                    mylxsw/<b>aidea-server</b>
                  </span>
                  <svg>
                    <use href="#i-ext" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://github.com/mylxsw/aidea-docker">
                  <svg>
                    <use href="#i-github" />
                  </svg>
                  <span>
                    mylxsw/<b>aidea-docker</b>
                  </span>
                  <svg>
                    <use href="#i-ext" />
                  </svg>
                </a>
              </li>
            </ul>
            <span className="lic">
              <svg>
                <use href="#i-scale" />
              </svg>
              MIT
            </span>
          </div>
          <div className="term">
            <div className="term-bar">
              <span className="lights">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="tt">aidea-docker</span>
              <button
                className={copied ? "ib copy done" : "ib copy"}
                type="button"
                aria-label="复制命令"
                onClick={copy}
              >
                <svg className="cp">
                  <use href="#i-copy" />
                </svg>
                <svg className="ok">
                  <use href="#i-check" />
                </svg>
              </button>
            </div>
            <pre>
              <code>
                <span className="tp">$ </span>
                <span className="tc">git</span>{" "}
                <span className="ts">clone</span>{" "}
                <span className="tu">
                  https://github.com/mylxsw/aidea-docker.git
                </span>
                {"\n"}
                <span className="tp">$ </span>
                <span className="tc">cd</span>{" "}
                <span className="tu">aidea-docker</span>
                {"\n"}
                <span className="tp">$ </span>
                <span className="tc">docker</span>{" "}
                <span className="ts">compose up</span>{" "}
                <span className="tf">-d</span>
                {"\n"}
                <span className="tp">$ </span>
                <i className="cur"></i>
              </code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
