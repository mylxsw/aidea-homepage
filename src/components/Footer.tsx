// Static, hook-free and handler-free: renders identically on the server,
// on hydration, and with JavaScript disabled.

const groups = [
  {
    label: "产品",
    links: [
      ["/v2", "V2.0 介绍"],
      ["/v1", "V1.0 归档"],
      ["/download", "下载"],
      ["/self-host", "私有部署"],
    ],
  },
  {
    label: "了解",
    links: [
      ["/about", "关于 AIdea"],
      ["/faq", "常见问题"],
      ["/versions", "版本状态"],
      ["https://github.com/mylxsw/aidea", "GitHub"],
      ["https://x.com/mylxsw", "X (@mylxsw)"],
    ],
  },
  {
    label: "条款",
    legal: true,
    links: [
      ["/privacy-policy.html", "隐私政策"],
      ["/terms-user.html", "用户协议"],
      ["/zhihuiguo.html", "智慧果"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <div className="ft-id">
            <a className="ft-brand" href="/">
              <img className="logo" src="/brands/aidea-168.webp" alt="" width="24" height="24" />
              AIdea
            </a>
            <small className="ft-tag">
              <a href="https://gulu.ai/">Gulu AI</a> 出品的开源 AI 应用
            </small>
          </div>
          <nav className="ft-nav" aria-label="页脚">
            {groups.map((group) => (
              <ul key={group.label} aria-label={group.label} className={"legal" in group ? "ft-legal" : undefined}>
                {group.links.map(([href, text]) => (
                  <li key={href}>
                    <a href={href}>
                      {text}
                      {href.startsWith("https:") && (
                        <svg className="ft-ext" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M7 17L17 7M8.5 7H17v8.5" />
                        </svg>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <div className="ft-base">
          <small>© 2026 AIdea</small>
          <a href="https://beian.miit.gov.cn/">鲁ICP备14009006号-1</a>
        </div>
      </div>
    </footer>
  );
}
