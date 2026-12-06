import { CopyButton } from "./CopyButton";

export function Footer({ interactive = false }: { interactive?: boolean }) {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <a className="brand" href="/">
          <img className="logo" src="/brands/aidea-168.webp" alt="" />
          AIdea
        </a>
        <nav aria-label="页脚">
          <a href="/about">关于 AIdea</a>
          <a href="/faq">常见问题</a>
          <a href="/versions">版本</a>
          <a href="https://gulu.ai/">Gulu AI</a>
          <a href="/privacy-policy.html">隐私政策</a>
          <a href="/terms-user.html">用户协议</a>
          <a href="/zhihuiguo.html">智慧果</a>
          <a href="https://github.com/mylxsw/aidea">GitHub</a>
        </nav>
        <small className="foot-meta">
          {interactive && (
            <CopyButton value="x-prometheus" label="复制微信号 x-prometheus" className="wxid">
              微信交流 <code>x-prometheus</code>
            </CopyButton>
          )}
          <a href="https://github.com/mylxsw/aidea/blob/main/LICENSE">MIT</a>
          <span>© 2026 AIdea</span>
          <a href="https://beian.miit.gov.cn/">鲁ICP备14009006号-1</a>
        </small>
      </div>
    </footer>
  );
}
