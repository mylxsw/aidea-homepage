import { Reveal } from "./Reveal";
import { CopyButton } from "./CopyButton";
export const commands = "git clone https://github.com/mylxsw/aidea-docker.git\ncd aidea-docker\nvi etc/config.yaml\ndocker compose up -d";

export function OpenSourceSection() {
  return (
    <section className="sec" id="open-source">
      <div className="wrap">
        <Reveal as="div" className="oss">
          <div>
            <h2 className="h2">
              V2.0
              <br />
              私有部署
            </h2>
            <p>Docker 默认部署 V2.0；V3 仍在开发预览中。</p>
            <p><a className="docs-link" href="/self-host">查看部署步骤</a></p>
            <ul className="repos" aria-label="开源仓库">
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
              <a className="tt" href="https://github.com/mylxsw/aidea-docker#使用说明">部署说明 ↗</a>
              <CopyButton value={commands} label="复制命令" />
            </div>
            <pre>
              <code>
                {commands.split("\n").map((line) => (
                  <span key={line}>
                    <span aria-hidden="true" className="tp">$ </span>
                    {line}{"\n"}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
