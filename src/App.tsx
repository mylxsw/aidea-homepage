import { useState, useRef, useLayoutEffect } from "react";
import { SvgSprite } from "./components/SvgSprite";
import { Navbar } from "./components/Navbar";
import { HeroStage } from "./components/HeroStage";
import { FeaturesBento } from "./components/FeaturesBento";
import { DownloadSection } from "./components/DownloadSection";
import { OpenSourceSection } from "./components/OpenSourceSection";
import { Footer } from "./components/Footer";
import { WeChatGuideModal } from "./components/WeChatGuideModal";
export function App() {
  const [guide, setGuide] = useState(false);
  const [wechat, setWeChat] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const preview = new URLSearchParams(location.search).get("wechat") === "1";
    setWeChat(preview || /MicroMessenger/i.test(navigator.userAgent));
    setGuide(preview);

    // Restore the fragment position after the interactive layout is measured.
    if (location.hash) {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  function openGuide(trigger: HTMLElement) {
    returnFocus.current = trigger;
    setGuide(true);
  }
  useLayoutEffect(() => {
    if (!guide) {
      returnFocus.current?.focus();
      returnFocus.current = null;
    }
  }, [guide]);
  return (
    <>
      <SvgSprite />
      <div inert={guide}>
        <Navbar />
        <main id="top">
          <HeroStage />
          <FeaturesBento />
          <OpenSourceSection />
          <DownloadSection wechat={wechat} onGuide={openGuide} />
          <section className="wrap product-summary" aria-labelledby="about-aidea">
            <h2 id="about-aidea">关于 AIdea</h2>
            <p>AIdea 是 <a href="https://gulu.ai/">Gulu AI</a> 的开源 AI 应用。V2.0 提供多模型聊天和图像生成，支持 macOS、Windows、Android 和 Web，也可以用 Docker 私有部署。V3 正在开发中。</p>
            <a href="/about">了解 AIdea</a>
          </section>
        </main>
        <Footer />
      </div>
      {guide && <WeChatGuideModal onClose={() => setGuide(false)} />}
    </>
  );
}
