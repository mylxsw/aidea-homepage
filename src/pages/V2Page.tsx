import { SiteLayout } from "../components/SiteLayout";
import { Icon } from "../components/Icon";
import { DownloadSection } from "../components/DownloadSection";
import { ScreenshotGallery } from "../components/ScreenshotGallery";
import { Reveal } from "../components/Reveal";
import { webUrl } from "../data/platforms";
import { CheckoutCommand } from "./CheckoutCommand";
import { VersionSwitch } from "./VersionSwitch";
import "../styles/version-pages.css";
import "../styles/v2.css";

const github = "https://github.com/mylxsw/";
const stack = [
  {
    title: "Flutter 客户端",
    path: "mylxsw/aidea · v2.x",
    href: github + "aidea/tree/v2.x",
    chips: [
      ["macOS", "apple"],
      ["Windows", "win"],
      ["Android", "android"],
      ["Web", "globe"],
    ],
  },
  {
    title: "Go 服务端",
    path: "mylxsw/aidea-server · v2.x",
    href: github + "aidea-server/tree/v2.x",
    chips: [["Glacier"], ["Eloquent"], ["OpenAI 兼容 API"]],
  },
  {
    title: "多模型对话",
    path: "app.aicode.cc",
    href: webUrl,
    chips: [
      ["深度思考", "atom"],
      ["联网搜索", "globe"],
      ["数字人", "role"],
    ],
  },
  {
    title: "私有部署",
    path: "mylxsw/aidea-docker",
    href: github + "aidea-docker",
    chips: [["MIT", "scale"], ["Docker Compose"]],
  },
];
const tutorials = [
  ["Flutter 前端环境搭建", "https://mp.weixin.qq.com/s/bgAIH6s7t5IREusK_WtpRg"],
  [
    "Golang 服务端环境搭建",
    "https://mp.weixin.qq.com/s?__biz=MzA3NTU1NDk4Mg==&mid=2454663711&idx=1&sn=c2c66abc20f8e0900afe645ff1f552ac&chksm=88d55bd6bfa2d2c063ea15a4e8864c197009b49233c710b85725f1aa946836e15a26439c69a7&scene=178&cur_album_id=3204997940193296389#rd",
  ],
  [
    "Windows 编译环境搭建",
    "https://mp.weixin.qq.com/s?__biz=MzA3NTU1NDk4Mg==&mid=2454663731&idx=1&sn=2aa4841daeb8dc4132e8abe63f585996&chksm=88d55bfabfa2d2ecce8224dcf23da6f911d3d8324121d141fd5c0324197c6f4845dd63639ac2&scene=178&cur_album_id=3204997940193296389#rd",
  ],
  [
    "Windows 安装包创建",
    "https://mp.weixin.qq.com/s?__biz=MzA3NTU1NDk4Mg==&mid=2454663689&idx=1&sn=73c93edd9ddacb2d4c36061cc79be059&chksm=88d55bc0bfa2d2d6ecaa7979835431467105d9572953f1e96c0f735df3fe60d4f6d6137f041d&scene=178&cur_album_id=3204997940193296389#rd",
  ],
];

function SourcePanel() {
  return (
    <section className="sec" id="source">
      <div className="wrap">
        <Reveal className="oss src">
          <h2 className="h2">源码与部署</h2>
          <div className="src-l">
            <div className="cmds">
              <CheckoutCommand revision="v2.x" />
              <figure className="source-snapshot">
                <figcaption>源码快照</figcaption>
                <CheckoutCommand revision="2.0.1" />
              </figure>
            </div>
            <ul className="repos" aria-label="源码与部署">
              {["aidea", "aidea-server", "aidea-docker"].map((name) => {
                const branch = name !== "aidea-docker";
                return (
                  <li key={name}>
                    <a className="mono" href={github + name + (branch ? "/tree/v2.x" : "")}>
                      <Icon name="github" />
                      <span>
                        mylxsw/<b>{name}</b>
                      </span>
                      {branch && <em className="br">v2.x</em>}
                      <Icon name="ext" />
                    </a>
                  </li>
                );
              })}
              {[
                ["deploy.md", "自托管部署指南"],
                ["deploy-vip.md", "代部署说明"],
              ].map(([file, label]) => (
                <li key={file}>
                  <a href={github + "aidea-server/blob/v2.x/docs/" + file}>
                    <Icon name="doc" />
                    <b>{label}</b>
                    <Icon name="ext" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="src-r">
            <h3>开发环境</h3>
            <ul className="repos" aria-label="开发环境">
              {tutorials.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>
                    <Icon name="doc" />
                    <b>{label}</b>
                    <Icon name="ext" />
                  </a>
                </li>
              ))}
            </ul>
            <span className="lic">
              <Icon name="scale" />
              MIT
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function V2Page() {
  return (
    <SiteLayout page="v2">
      <section className="hero">
        <div className="wrap hero-copy">
          <span className="state live">
            <i className="dv" />
            V2.0 · 现行可用
          </span>
          <h1>
            多模型 AI 聊天
            <br />
            <span>开源，全平台可用</span>
          </h1>
          <div className="cta">
            <a className="btn btn-p" href="#download">
              <Icon name="down" />
              下载 V2.0
            </a>
            <a className="btn btn-g" href={webUrl}>
              打开 Web 版
            </a>
          </div>
        </div>
        <ScreenshotGallery />
      </section>
      <section className="sec" id="stack">
        <div className="wrap">
          <Reveal as="h2" className="h2">
            全栈开源
          </Reveal>
          <Reveal className="stack">
            {stack.map((card) => (
              <a className="card sc" key={card.title} href={card.href}>
                <div className="sc-h">
                  <h3>{card.title}</h3>
                  <Icon name="ext" className="sc-go" />
                </div>
                <ul className="chips">
                  {card.chips.map(([label, icon]) => (
                    <li
                      key={label}
                      className={["Glacier", "Eloquent"].includes(label) ? "m" : undefined}
                    >
                      {icon && <Icon name={icon} />}
                      {label}
                    </li>
                  ))}
                </ul>
                <code className="sc-foot">{card.path}</code>
              </a>
            ))}
          </Reveal>
        </div>
      </section>
      <DownloadSection detail />
      <SourcePanel />
      <VersionSwitch page="v2" />
    </SiteLayout>
  );
}
