import type { WorkspaceState } from "./useWorkspace";
export function AgentWorkspace({
  state: { model, supported, enabled, toggle, steps, setSteps },
  mobile = false,
}: {
  state: WorkspaceState;
  mobile?: boolean;
}) {
  const expanded = (key: string) => steps[key] ?? (key === "files" && !mobile);
  function toggleStep(key: string) {
    setSteps({ ...steps, [key]: !expanded(key) });
  }
  return (
    <div className="app">
      <div className="conv">
        <div className="msg-u">把本周三场会议的纪要整理成周报，按老格式。</div>
        <div className="msg-a">
          <div className="a-head">
            <svg className="mlogo">
              <use href={"#m-" + model.id} />
            </svg>
            <b>{model.name}</b>
          </div>
          <div className="mem">
            <svg>
              <use href="#i-memory" />
            </svg>
            <span>周报 · 结论先行</span>
            <span>项目 · AIdea V3</span>
          </div>
          <div inert={!enabled.think} className="fold f-think">
            <div>
              <div className={"x think" + (expanded("think") ? " open" : "")}>
                <button
                  className="x-h"
                  type="button"
                  onClick={() => toggleStep("think")}
                  aria-expanded={expanded("think")}
                >
                  <svg>
                    <use href="#i-atom" />
                  </svg>
                  已思考 6 秒
                  <svg className="chev">
                    <use href="#i-chev" />
                  </svg>
                </button>
                <div className="x-b">
                  <div>
                    <p>
                      先查日程确认三场会议，再检索纪要；按「结论先行」归纳，外部信息联网核实。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div inert={!enabled.tools} className="fold f-tools">
            <div>
              <ol className="tl">
                <li
                  className={"x step" + (expanded("calendar") ? " open" : "")}
                >
                  <button
                    className="x-h"
                    type="button"
                    onClick={() => toggleStep("calendar")}
                    aria-expanded={expanded("calendar")}
                  >
                    <i className="node">
                      <svg>
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>读取本周日程</b>
                    <code>calendar.list</code>
                    <em>0.4s</em>
                    <svg className="chev">
                      <use href="#i-chev" />
                    </svg>
                  </button>
                  <div className="x-b">
                    <div>
                      <div className="st-d kv">
                        <span>12/01</span>产品周会<span>12/02</span>设计评审
                        <span>12/04</span>技术同步
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"x step" + (expanded("files") ? " open" : "")}>
                  <button
                    className="x-h"
                    type="button"
                    onClick={() => toggleStep("files")}
                    aria-expanded={expanded("files")}
                  >
                    <i className="node">
                      <svg>
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>检索会议纪要</b>
                    <code>files.search</code>
                    <em>1.1s</em>
                    <svg className="chev">
                      <use href="#i-chev" />
                    </svg>
                  </button>
                  <div className="x-b">
                    <div>
                      <div className="st-d files">
                        <span>
                          <svg>
                            <use href="#i-doc" />
                          </svg>
                          产品周会纪要.md
                        </span>
                        <span>
                          <svg>
                            <use href="#i-doc" />
                          </svg>
                          设计评审记录.md
                        </span>
                        <span>
                          <svg>
                            <use href="#i-doc" />
                          </svg>
                          技术同步.md
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
                <li inert={!enabled.search} className="fold f-search">
                  <div>
                    <div
                      className={"x step" + (expanded("search") ? " open" : "")}
                    >
                      <button
                        className="x-h"
                        type="button"
                        onClick={() => toggleStep("search")}
                        aria-expanded={expanded("search")}
                      >
                        <i className="node">
                          <svg>
                            <use href="#i-check" />
                          </svg>
                        </i>
                        <b>核对公开信息</b>
                        <code>web.search</code>
                        <em>2.3s</em>
                        <svg className="chev">
                          <use href="#i-chev" />
                        </svg>
                      </button>
                      <div className="x-b">
                        <div>
                          <div className="st-d kv">
                            <span>query</span>开源 AI Agent 私有部署
                            <span>sources</span>5
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className={"x step" + (expanded("report") ? " open" : "")}>
                  <button
                    className="x-h"
                    type="button"
                    onClick={() => toggleStep("report")}
                    aria-expanded={expanded("report")}
                  >
                    <i className="node">
                      <svg>
                        <use href="#i-check" />
                      </svg>
                    </i>
                    <b>生成周报</b>
                    <code>docs.create</code>
                    <em>0.8s</em>
                    <svg className="chev">
                      <use href="#i-chev" />
                    </svg>
                  </button>
                  <div className="x-b">
                    <div>
                      <div className="st-d kv">
                        <span>title</span>第 49 周周报<span>format</span>
                        结论先行 · 3 节
                      </div>
                    </div>
                  </div>
                </li>
              </ol>
            </div>
          </div>
          <div className="ans">
            第 49 周周报已生成，结论先行：
            <ol>
              <li>
                <div>
                  V3 Agent 内核进入联调，记忆模块下周提测
                  <sup className="ct">1</sup>
                </div>
              </li>
              <li>
                <div>
                  移动端输入栏改版通过评审<sup className="ct">2</sup>
                </div>
              </li>
              <li inert={!enabled.search} className="fold f-search">
                <div>
                  同类开源项目均未提供一键私有部署<sup className="ct">3</sup>
                </div>
              </li>
            </ol>
          </div>
          <div inert={!enabled.tools} className="fold f-tools sh">
            <div>
              <a
                className="doc"
                href="#features"
                onClick={(e) => e.preventDefault()}
              >
                <span className="doc-th">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span className="doc-t">
                  <b>第 49 周周报</b>
                  <small>3 节 · 1,280 字</small>
                </span>
                <svg>
                  <use href="#i-ext" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="composer">
        <div className="cm-in">给 AIdea 布置任务…</div>
        <div className="cm-row">
          <span className="ib">
            <svg>
              <use href="#i-plus" />
            </svg>
          </span>
          <button
            className="cap"
            type="button"
            aria-label="深度思考"
            data-cap="think"
            disabled={!supported.think}
            title={supported.think ? undefined : "当前模型不支持"}
            aria-pressed={enabled.think}
            onClick={() => toggle("think")}
          >
            <svg>
              <use href="#i-atom" />
            </svg>
            <span>深度思考</span>
          </button>
          <button
            className="cap"
            type="button"
            aria-label="联网搜索"
            data-cap="search"
            disabled={!supported.search}
            title={supported.search ? undefined : "当前模型不支持"}
            aria-pressed={enabled.search}
            onClick={() => toggle("search")}
          >
            <svg>
              <use href="#i-globe" />
            </svg>
            <span>联网搜索</span>
          </button>
          <button
            className="cap"
            type="button"
            aria-label="工具"
            data-cap="tools"
            disabled={!supported.tools}
            title={supported.tools ? undefined : "当前模型不支持"}
            aria-pressed={enabled.tools}
            onClick={() => toggle("tools")}
          >
            <svg>
              <use href="#i-tool" />
            </svg>
            <span>工具</span>
          </button>
          <span className="sp"></span>
          <span className="ib">
            <svg>
              <use href="#i-mic" />
            </svg>
          </span>
          <span className="send">
            <svg>
              <use href="#i-up" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
