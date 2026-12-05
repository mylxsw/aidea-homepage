# AIdea 官网

AIdea V3 开发预览及 V2.0 下载入口。使用 React 19、TypeScript、Vite 8 和 npm，构建为可直接部署的静态站点。

## 本地开发

使用 Node.js 22.12+ 或 24 LTS，在项目根目录运行：

```sh
npm ci
npm run dev
```

通过 `?theme=dark` 或 `?theme=light` 预览主题，通过 `?wechat=1` 验证微信引导层及安装包下载拦截。

## 构建和验证

```sh
npm run typecheck
npm run build
npm run preview
```

运行端到端测试前安装 Chromium：

```sh
npx playwright install chromium
npm test
```

也可以通过 `CHROMIUM_PATH` 指定本机 Chromium 可执行文件。测试会构建生产版本、启动本地预览，并验证演示交互、平台下载和兼容页面。

## 目录与部署

- `index.html` 包含页面元数据、图标和首屏主题初始化脚本。
- `src/components/` 实现导航、共享工作区、能力演示、终端和下载引导。
- `src/data/` 保存模型能力、演示记忆和下载平台数据。
- `src/styles/` 保存主题、布局、动画和响应式样式。
- `public/` 保存三个兼容页面和 Apple Universal Links 配置。
- `tests/` 保存 Playwright 生产预览测试。

将 `dist/` 的全部内容（含隐藏目录）上传至静态服务器的站点根目录。首页使用根路径资源。配置服务器直接提供三个 HTML 页面及 `/.well-known/apple-app-site-association`，后者应通过 HTTPS 返回原始文件、HTTP 200 和 `application/json`。部署时保留线上独立维护的历史入口。

旧二维码和分享链接访问 `/app-download/` 时，由该目录的静态入口跳转至 `/#download`。
