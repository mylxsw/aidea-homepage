# 官网发布核对 · 2026-12-06

## 客户端标志

[公开发布 2.0.0](https://github.com/mylxsw/aidea/releases/tag/2.0.0) 对应 `63288f95718769e5fbdf72e755431c61e2fda72e`。[图标生成配置](https://github.com/mylxsw/aidea/blob/63288f95718769e5fbdf72e755431c61e2fda72e/flutter_launcher_icons.yaml) 指定 Android、iOS、Web 使用 `assets/app.png`，macOS 和 Windows 使用 `assets/app-macos.png`。桌面启动图源 SHA-256 为 `8883d452d50a73e8492e941a8685e3abacfaf5e5c99ea1f288f48741b0e9a73b`。

[设置页](https://github.com/mylxsw/aidea/blob/63288f95718769e5fbdf72e755431c61e2fda72e/lib/page/setting/setting_screen.dart) 和 [登录页](https://github.com/mylxsw/aidea/blob/63288f95718769e5fbdf72e755431c61e2fda72e/lib/page/auth/signin_screen.dart) 直接显示 `assets/app.png`。下载 Android 发布 APK 后，对 `assets/flutter_assets/assets/app.png` 解包取哈希，与标签源文件、主干 `cea454f7b48abd7c484f9afbf559ebfd31cea0fa` 源文件和网站 `public/dist/images/app.png` 一致，均为 `bbbf5bc78ae5248e5a83b231efa0d41cf9e30abc8c55926c9502b6a5dc03fe71`。官网、标签图标、主屏快捷方式及兼容页面共用该路径。

浏览器直接请求的 `/favicon.ico` 也取自同一 `public/dist/images/app.png`，以 Lanczos 缩放至 32 × 32 后编码为 ICO，SHA-256 为 `436607b949cfcbeb0f6514fc765bbb68cabc82684463f499dd6571191ecc4d03`。

## 模型及接口

本地文件在 `public/brands/`。PNG 和 SVG 保留官方原件，Qwen 和 MiniMax 从官方 ICO 解码为 PNG。白底留白保证深色页面对比。图标用于识别产品，商标归各品牌所有。本次没有引入第三方图标库。

| 项目 | 第一方页面或品牌包 | 资产来源 | 本地 SHA-256 |
| --- | --- | --- | --- |
| claude | [第一方来源](https://claude.com) | [原件](https://claude.com/icon.png) | `733f24f4c52acb15eb0fbded1cf40eb42b4ba8e62b882acac70b6234b50919a8` |
| Grok | [Apple Lookup](https://itunes.apple.com/lookup?id=6670324846&country=us) | [发布者图像](https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5f/14/96/5f149621-d001-96e7-9af4-372ab9319ecf/AppIcon-0-0-1x_U007epad-0-0-0-1-0-0-0-85-220.png/512x512bb.jpg) | `ee90cd36ece52e8f978655dc273c3d2c93b91e17298f68f67a787d9324716d34` |
| gemini | [第一方来源](https://gemini.google.com) | [原件](https://www.gstatic.com/lamda/images/gemini_sparkle_4g_512_lt_f94943af3be039176192d.png) | `5e7cfecaa53f4f65a313fe89b0f389548126544a78fad8489510c70ae641a4a1` |
| deepseek | [第一方来源](https://github.com/deepseek-ai/awesome-deepseek-integration/tree/172dc8b74a0d549f4bce9850f7fe6a25b37a5ac7/docs/_logo%20svg) | [原件](https://raw.githubusercontent.com/deepseek-ai/awesome-deepseek-integration/172dc8b74a0d549f4bce9850f7fe6a25b37a5ac7/docs/_logo%20svg/ICON.svg) | `b15083e3cbb398bd35619b758c43adc0a632efccc7e2d69f2481a860862910fe` |
| qwen | [第一方来源](https://qwen.ai/home) | [原件](https://qwen.ai/favicon.ico) | `36648f25a85c945c09c3e6fda35c0ccd98eef7e41d15bfbb5a12196c578ec669` |
| kimi | [第一方来源](https://www.kimi.com) | [原件](https://www.kimi.com/pwa-192.png) | `6c14f9c3062e953b3ed57ae3e19db931c1c1bba38d4d8d55550544f31d55e469` |
| doubao | [第一方来源](https://www.doubao.com) | [原件](https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/doubao/doubao_avatar_red_favicon.png) | `a8dfeb4bda3ac5fd75e91af410996dbfb46a395a79a830079d2f42dcb45baecb` |
| minimax | [第一方来源](https://www.minimax.io) | [原件](https://www.minimax.io/favicon.ico) | `03748eb9fb0bb7d28b52c8d493b9c158a77b5300e71ab2f2adfe2f195ac5bfdb` |
| openrouter | [第一方来源](https://openrouter.ai) | [原件](https://openrouter.ai/favicon/glyph.png) | `e6ce76bf956ac68569a7b1456fe0310fb9cc22bc1bc0fd8defd5daae099480b8` |

- GPT 旁为 OpenAI 厂商标识，保留官方 favicon 的黑白与内置留白。来源为 [OpenAI SVG 原件](https://openai.com/favicon.svg)，SHA-256 为 `ed615b8fd9703863918daae6106396a42926fd167abc1bcad4aca860ff0f7ba6`。[OpenAI 品牌指南](https://openai.com/brand/)
- GLM 旁为智谱 Z.AI 厂商标识。[GLM-5](https://github.com/zai-org/GLM-5/tree/83c03d317378f86f0a012f7c4cd48b6243c7e69b) 与 [GLM-4.5](https://github.com/zai-org/GLM-4.5/tree/170f20b2c10659008fdbc909d478bc2a75bc3627) README 引用相同的 `resources/logo.svg`，SHA-256 均为 `e60742a0b37f805e654249dedb7b6ca11c785a60a2dd9ae33864668dce217693`。[官方 SVG 原件](https://github.com/zai-org/GLM-5/blob/83c03d317378f86f0a012f7c4cd48b6243c7e69b/resources/logo.svg)
- Apple 正式分发记录返回 Grok、X Corp.、`ai.x.GrokApp`、版本 1.4.72。使用 artworkUrl512 的原始 JPEG，视觉核对为黑底银色 Grok 符号。
- 自定义兼容接口是连接方式，使用文字。OpenRouter 使用其产品页声明的 glyph。
- 第三方产品页可更新，追溯时请按本地哈希核对。没有将厂商的网页图标解释成对产品集成或商标许可的背书。

## 发布、操作与兼容性

- GitHub Release 列表有 macOS DMG、Windows ZIP、Android APK；Windows ZIP 内为安装程序。Web 是独立入口，iOS 无对应发布文件。下载页明确区分 V2.0 下载与 V3 交互演示。
- V3 工作区只在浏览器内切换示例步骤和模型。已移除按整个系列断言能力、GLM 限免、下周提测及竞品部署结论。
- [Compose 配置](https://github.com/mylxsw/aidea-docker/blob/e6857af4983912e5c445d134c3389cb5c13eb21f/docker-compose.yaml) 默认使用 aidea-server 和 aidea-web 的 2.0.0 镜像，V3 为开发预览。部署仓库要求先修改 `etc/config.yaml`，包括按需要配置提供商凭据。官网展示、复制的命令共用同一字符串，并链接配置说明。本次核对命令与文档，未启动数据库和模型服务。[部署仓库固定版本](https://github.com/mylxsw/aidea-docker/blob/e6857af4983912e5c445d134c3389cb5c13eb21f/README.md)
- 浏览器请求确认项目仓库、2.0.0 发布页、Web、V1、三个兼容说明页、关联文件和旧图标路径返回 200。`/app-download` 转到独立下载站，`/social/github` 转到作者主页。兼容页 Bootstrap 4.0.0 外链返回 CSS。备案入口本机返回 521，保留原官方地址。没有验证登录后功能或运行三个平台的安装程序。

## 截图与复核

[screenshots](screenshots/) 含生产站 `before` 和本地构建 `after` 各八张 Chromium PNG。1440 和 390 分别是桌面与移动视口宽度，light/dark 对应主题，menu 为打开菜单后的局部截图，其余为整页。浏览器使用 reduced motion。可依次核对导航与工作区、模型菜单、角色和模型网格、部署示例、下载面板及页脚。浏览器测试覆盖键盘选择与焦点恢复、移动宽度下切换模型、本地资源解码、复制配置步骤和旧页面字节。

## 小图传输复核 · 基线 949c80f

上文记录品牌原件及当时的引用位置。下表记录首页当前使用的派生文件。Vite 将 `public/` 复制到构建目录；旧资源仍可按原 URL 获取，以兼容已缓存的 HTML 和 JS。新文件使用带尺寸的新 URL。没有修改缓存响应头。

| 图位 / 源文件 | 原边长 | 当前文件（public/brands） | 原传输 B | 当前传输 B |
| --- | ---: | --- | ---: | ---: |
| AIdea，dist/images/app.png | 512 | aidea-168.webp | 145130 | 15372 |
| Claude | 192 | claude-116.webp | 4787 | 3536 |
| Gemini | 512 | gemini-116.webp | 61823 | 4980 |
| Grok | 512 | grok-116.webp | 28197 | 3506 |
| 豆包 | 76 | doubao.png | 8740 | 8740 |
| Qwen | 80 | qwen-80.webp | 1912 | 622 |
| Kimi | 192 | kimi-116.webp | 21645 | 5360 |
| MiniMax | 32 | minimax-32.webp | 1656 | 1412 |
| OpenRouter | 512 | openrouter-116.webp | 16833 | 2070 |
| DeepSeek / OpenAI / Z.AI | SVG | 原 SVG | 4262 | 4262 |

**显示和编码。** AIdea 导航、页脚、下载图位分别为 26、22、56 CSS px，共用 168 px 图。模型选择器、菜单、回答头、角色图位分别为 20、28、22、20 px；模型网格最大 36 px（移动端 32 px），选中或悬停放大至 1.06 倍。116 px 覆盖整个 36 px 图框的 3× 放大尺寸，包括原有内边距。Qwen、MiniMax 按原尺寸编码。豆包直接使用 76 px 官方 PNG，保留内嵌 Display P3 ICC 配置。原件比先前的 sRGB WebP 多 2924 B，可在支持广色域的屏幕上保留品牌色。

从表内已核实的原文件用 Chromium Canvas 高质量平滑等比缩小，以 RGBA PNG 为参考，再用 FFmpeg libwebp lossless、compression_level 6 编码。对比原文件、缩放 PNG、无损 WebP 后，其余八种页面栅格选择了各自更小的无损 WebP。例如 AIdea 的 168 px PNG 为 26165 B，无损 WebP 为 15372 B；有损 Q92 为 4634 B，但会再次量化颜色。最初的回归测试使用浏览器重新缩放原件作逐像素参考。跨平台复测后的验证方法见下节。

**冷缓存浏览器实测。** 在全新 Chromium 上下文分别访问生产首页和本地构建，测量 1440 px（1×、3×）与 390 px（3×）。等图片解码后按 `document.images[].currentSrc` 去重，从 Resource Timing 取 `encodedBodySize`，不计响应头。为使两端 SVG 传输口径一致，本地 HTTP 预览对三个原样 SVG 提供生产站实际返回的 Brotli 响应体；解压字节与构建文件逐一核对。其余图片由构建目录直接提供。三组测量均为 12 个 URL，294985 → 49860 B，节省 245125 B（83.1%）。打开模型菜单后新增 0 B。

**浏览器图标。** 首页和三个兼容页面分别声明 32 px favicon PNG（1781 B）、180 px Apple touch PNG（29494 B），都从同一 AIdea 原件派生。原 favicon 单取为 145130 B，与原首页 AIdea 图片共用 URL；现将 favicon 单取并与页面图按 URL 合并，冷下载合计 294985 → 51641 B。Apple touch 按主屏图标单列，不计入普通首页；直接请求 `/favicon.ico` 仍提供既有 ICO。以上统计排除文档截图、未请求的历史文件和非图片资源。

### 跨平台质量复测

Mac mini 复测发现同一 AIdea 原件在 Chrome Canvas 的 `imageSmoothingQuality="high"` 下重采样后，与候选图的单像素最大差达到 19（旧测试上限 2）。这个选项只指定质量偏好，无法固定各平台、浏览器版本和渲染后端使用的缩放实现。没有证据表明某一特定颜色配置是这次差异的原因。

- 字节基准固定于已审查提交 `4e9254037b93ca5c5786f0389acdc835cdbf4323`。测试通过 HTTP 读取正式源文件及 10 个派生文件，分别核对 [SHA-256 清单](../../tests/fixtures/brand-images.json)。豆包另行核对官方 PNG 全文件哈希，覆盖 ICC 配置。即使只有一个边缘像素被改动，候选文件哈希也会变化。
- 独立的内容验证在浏览器里按原始尺寸解码两张图，读出 sRGB RGBA。测试中的 JavaScript 按像素相交面积，将两者分别积分到同一个 16×16 网格。透明边缘按 alpha 预乘颜色计入。整个流程没有 Canvas 缩放，也没有从候选图反推参考图。
- 三项指标分别是网格透明度 RMS、逐色道平均绝对误差的最大值、按 Rec.709 权重计算的 sRGB 亮度 RMS，均要求小于 2（0–255 尺度）。后两项逐格比较，保留空间位置。Linux Chromium 上所有文件的三项最大值依次为 1.166、0.809、1.284；这项低频对照验证来源和整体图形，高频细节由候选文件哈希锁定。
- 在 Linux 或 macOS 项目根目录运行 `npm ci` 后，以 `CHROMIUM_PATH="/使用的浏览器可执行文件" npm test` 复测全部用例。标准 Playwright Chromium 已安装时可直接运行 `npm test`。测试还会检查实际解码、尺寸与 DPR、首页体积、键盘操作及移动端模型菜单。
