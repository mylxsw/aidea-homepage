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

## 合并构建产物到 iaas

`ai.aicode.cc` 官网对应 `iaas` 仓库 `dev` 分支的 `server/aliyun-docker/aidea/aidea-download/webroot/`。其中 `app-download/` 是 `aidea.aicode.cc` 的独立站点根目录，包含 `v1.html`，由 iaas 维护。官网的「V1 旧版」直接链接至 `https://aidea.aicode.cc/v1.html`。

在本项目根目录执行以下命令。默认两个仓库位于同一父目录；其他布局可先将 `IAAS_REPO` 设为 iaas 本地检出路径。

```sh
(
  set -eu
  iaas_repo=${IAAS_REPO:-../iaas}
  webroot="$iaas_repo/server/aliyun-docker/aidea/aidea-download/webroot"
  test "$(git -C "$iaas_repo" branch --show-current)" = dev
  test -d "$webroot/app-download"
  npm run build
  test ! -e dist/app-download

  rsync -r --checksum --itemize-changes \
    --exclude='/app-download/' \
    --include='/index.html' --include='/assets/***' \
    --include='/privacy-policy.html' --include='/terms-user.html' --include='/zhihuiguo.html' \
    --include='/.well-known/' --include='/.well-known/apple-app-site-association' \
    --exclude='*' dist/ "$webroot/"
)
```

该命令仅将列出的官网文件合并进本地 webroot。目标中已有的其他页面、独立站点及其他 `.well-known/` 文件均会保留。Apple Universal Links 配置应通过 HTTPS 在原路径返回 HTTP 200 和 `application/json`。
