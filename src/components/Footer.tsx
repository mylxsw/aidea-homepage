export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <a className="brand" href="#top">
          <svg className="logo">
            <use href="#logo" />
          </svg>
          AIdea
        </a>
        <nav aria-label="页脚">
          <a href="privacy-policy.html">隐私政策</a>
          <a href="terms-user.html">用户协议</a>
          <a href="zhihuiguo.html">智慧果</a>
          <a href="https://github.com/mylxsw/aidea">GitHub</a>
        </nav>
        <small className="foot-meta">
          <span>© 2026 AIdea</span>
          <a href="https://beian.miit.gov.cn/">鲁ICP备14009006号-1</a>
        </small>
      </div>
    </footer>
  );
}
