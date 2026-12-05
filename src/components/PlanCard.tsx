import { Reveal } from "./Reveal";
import { useState } from "react";
export function PlanCard() {
  const [step, setStep] = useState(0);
  return (
    <Reveal as="article" className="card c-plan">
      <header className="c-h">
        <h3>自主规划与执行</h3>
        <span className="v3" title="V3 开发中">
          <i className="dp"></i>V3
        </span>
      </header>
      <div className="plan">
        <ol className="pipe">
          <li className="goal">
            <i>
              <svg>
                <use href="#i-sparkle" />
              </svg>
            </i>
            筹备 12 月东京出差
          </li>
          <li>
            <button
              className="ps"
              type="button"
              aria-pressed={step === 0}
              onClick={() => setStep(0)}
            >
              <i className="pn ok">
                <svg>
                  <use href="#i-check" />
                </svg>
              </i>
              <span>
                <b>查询航班</b>
                <code>flights.search</code>
              </span>
              <em>1.2s</em>
            </button>
          </li>
          <li>
            <button
              className="ps"
              type="button"
              aria-pressed={step === 1}
              onClick={() => setStep(1)}
            >
              <i className="pn ok">
                <svg>
                  <use href="#i-check" />
                </svg>
              </i>
              <span>
                <b>比较酒店</b>
                <code>hotels.compare</code>
              </span>
              <em>2.6s</em>
            </button>
          </li>
          <li>
            <button
              className="ps"
              type="button"
              aria-pressed={step === 2}
              onClick={() => setStep(2)}
            >
              <i className="pn ok">
                <svg>
                  <use href="#i-check" />
                </svg>
              </i>
              <span>
                <b>写入日历</b>
                <code>calendar.create</code>
              </span>
              <em>0.3s</em>
            </button>
          </li>
          <li className="run">
            <button
              className="ps"
              type="button"
              aria-pressed={step === 3}
              onClick={() => setStep(3)}
            >
              <i className="pn run"></i>
              <span>
                <b>起草请假邮件</b>
                <code>mail.draft</code>
              </span>
              <em></em>
            </button>
          </li>
          <li>
            <button
              className="ps"
              type="button"
              aria-pressed={step === 4}
              onClick={() => setStep(4)}
            >
              <i className="pn wait"></i>
              <span>
                <b>汇总行程单</b>
                <code>docs.create</code>
              </span>
              <em></em>
            </button>
          </li>
        </ol>
        <div className="p-detail">
          <div className={step === 0 ? "pd on" : "pd"}>
            <div className="pd-h">
              <svg>
                <use href="#i-plane" />
              </svg>
              flights.search
              <span className="pill">
                <svg>
                  <use href="#i-check" />
                </svg>
                1.2s
              </span>
            </div>
            <div className="pd-b">
              <div className="row sel">
                <code>MU 523</code>
                <span className="tm">
                  08:55<i></i>12:50
                </span>
                <em>¥2,140</em>
                <svg>
                  <use href="#i-check" />
                </svg>
              </div>
              <div className="row">
                <code>NH 968</code>
                <span className="tm">
                  09:40<i></i>13:35
                </span>
                <em>¥2,680</em>
                <svg>
                  <use href="#i-check" />
                </svg>
              </div>
              <div className="row">
                <code>JL 876</code>
                <span className="tm">
                  14:20<i></i>18:05
                </span>
                <em>¥2,350</em>
                <svg>
                  <use href="#i-check" />
                </svg>
              </div>
            </div>
          </div>
          <div className={step === 1 ? "pd on" : "pd"}>
            <div className="pd-h">
              <svg>
                <use href="#i-bed" />
              </svg>
              hotels.compare
              <span className="pill">
                <svg>
                  <use href="#i-check" />
                </svg>
                2.6s
              </span>
            </div>
            <div className="pd-b">
              <div className="row">
                <b>银座</b>
                <small>★ 4.7</small>
                <em>¥1,180</em>
                <svg>
                  <use href="#i-check" />
                </svg>
              </div>
              <div className="row sel">
                <b>新宿</b>
                <small>★ 4.6</small>
                <em>¥860</em>
                <svg>
                  <use href="#i-check" />
                </svg>
              </div>
              <div className="row">
                <b>涩谷</b>
                <small>★ 4.5</small>
                <em>¥920</em>
                <svg>
                  <use href="#i-check" />
                </svg>
              </div>
            </div>
          </div>
          <div className={step === 2 ? "pd on" : "pd"}>
            <div className="pd-h">
              <svg>
                <use href="#i-cal" />
              </svg>
              calendar.create
              <span className="pill">
                <svg>
                  <use href="#i-check" />
                </svg>
                0.3s
              </span>
            </div>
            <div className="cal">
              <span>一</span>
              <span>二</span>
              <span>三</span>
              <span>四</span>
              <span>五</span>
              <span>六</span>
              <span>日</span>
              <b>14</b>
              <b>15</b>
              <b>16</b>
              <b>17</b>
              <b>18</b>
              <b className="we">19</b>
              <b className="we">20</b>
              <span className="ev">东京出差</span>
              <span className="ev n a">MU 523 · 08:55</span>
              <span className="ev n b">新宿 · 4 晚</span>
            </div>
          </div>
          <div className={step === 3 ? "pd on" : "pd"}>
            <div className="pd-h">
              <svg>
                <use href="#i-mail" />
              </svg>
              mail.draft
              <span className="pill">
                <i className="spin"></i>
              </span>
            </div>
            <div className="mail">
              <div className="mf">
                <span>主题</span>请假申请 · 12/14 – 12/18
              </div>
              <p>
                您好，我计划 12 月 14 日至 18 日赴东京出差，期间工作已交接给
                <i className="caret"></i>
              </p>
            </div>
          </div>
          <div className={step === 4 ? "pd on" : "pd"}>
            <div className="pd-h">
              <svg>
                <use href="#i-doc" />
              </svg>
              docs.create
            </div>
            <div className="sk">
              <i></i>
              <i></i>
              <i></i>
              <i></i>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
