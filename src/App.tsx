import { SiteLayout } from "./components/SiteLayout";
import { HeroStage } from "./components/HeroStage";
import { FeaturesBento } from "./components/FeaturesBento";
import { DownloadSection } from "./components/DownloadSection";
import { OpenSourceSection } from "./components/OpenSourceSection";

export function App() {
  return (
    <SiteLayout page="home">
      <HeroStage />
      <FeaturesBento />
      <OpenSourceSection />
      <DownloadSection />
      <section className="wrap product-summary" aria-labelledby="about-aidea">
        <h2 id="about-aidea">关于 AIdea</h2>
        <p>AIdea 是 <a href="https://gulu.ai/">Gulu AI</a> 的开源 AI 应用。V2.0 提供多模型聊天和图像生成，支持 macOS、Windows、Android 和 Web，也可以用 Docker 私有部署。V3 正在开发中。</p>
        <a href="/about">了解 AIdea</a>
      </section>
    </SiteLayout>
  );
}
