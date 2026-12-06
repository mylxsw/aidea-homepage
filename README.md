# AIdea 官网

AIdea V3 开发预览及 V2.0 下载入口。使用 React 19、TypeScript、Vite 8 和 npm，构建时将首页和产品说明渲染成静态 HTML，首页加载后保留交互。

## 本地开发

使用 Node.js 22.12+ 或 24 LTS，在项目根目录运行：

```sh
npm ci
npm run dev
```

说明页和完整 HTML 在构建后通过 `npm run preview` 访问。通过 `?theme=dark` 或 `?theme=light` 预览主题，通过 `?wechat=1` 验证微信引导层及安装包下载拦截。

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

## 目录

- `index.html` 是页面模板，包含图标和首屏主题初始化脚本。
- `src/site-pages.tsx` 保存产品说明、FAQ、页面元数据和结构化数据，`scripts/prerender.mjs` 生成页面、站点地图和 robots.txt。
- `functions/_middleware.js` 处理旧官网镜像和 www 别名的跳转，发布时在仓库根目录运行 Wrangler。
- `src/components/` 实现导航、共享工作区、能力演示、终端和下载引导。
- `src/data/` 保存模型系列和厂商、演示记忆和下载平台数据。
- `src/styles/` 保存主题、布局、动画和响应式样式。
- `public/` 保存品牌图标、兼容页面、Pages 跳转规则及 Apple Universal Links 配置。
- `tests/` 保存 Playwright 生产预览测试。

## 发布到 Cloudflare Pages

官网 `aidea.gulu.ai` 使用已有 Pages 项目 `aidea-homepage`，生产分支是 `main`，上传目录是仓库根目录下的 `dist/`。旧域名 `ai.aicode.cc` 的官网页面跳转到新域，V2 客户端使用的 Universal Links 和法务等兼容路径继续由原地址提供。以下命令使用已登录且有该项目部署权限的 Wrangler。

### 构建和预览

在待发布提交上执行。测试会重新构建 `dist/`。以下示例使用非生产分支名 `release-preview` 创建 Pages 预览。

```sh
npm ci
npm test
npx wrangler pages deploy dist --project-name aidea-homepage --branch release-preview
```

打开 Wrangler 返回的预览 URL，核对首页、模型菜单、下载入口和兼容路径。直接访问 `/favicon.ico` 应返回 AIdea 图像；`/.well-known/apple-app-site-association` 应返回 HTTP 200 和 `application/json`。

### 生产发布与回退

预览通过并获准发布后，用同一份已验证的 `dist/` 发布到生产分支。如果合并后的内容发生变化，重新构建并预览。

```sh
npx wrangler pages deploy dist --project-name aidea-homepage --branch main
```

在 `https://aidea.gulu.ai` 复核上述路径。需要回退时，在 Cloudflare 控制台进入 **Workers & Pages → aidea-homepage → Deployments**，找到上一个已验证的 **Production** 部署，在操作菜单选择 **Rollback to this deployment** 并确认，然后复核生产域名。[Pages 上传说明](https://developers.cloudflare.com/pages/get-started/direct-upload/) · [回退说明](https://developers.cloudflare.com/pages/configuration/rollbacks/)

### 独立下载站

`aidea.aicode.cc` 单独维护，官网构建只包含链接及旧路径跳转。官网「V1 旧版」指向 `https://aidea.aicode.cc/v1.html`；`public/_redirects` 将 `/app-download` 及其子路径转到下载站。历史上的 iaas webroot 与 rsync 流程属于旧源。
