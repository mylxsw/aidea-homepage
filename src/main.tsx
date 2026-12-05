import { useState, useRef, useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import { SvgSprite } from "./components/SvgSprite";
import { Navbar } from "./components/Navbar";
import { HeroStage } from "./components/HeroStage";
import { FeaturesBento } from "./components/FeaturesBento";
import { DownloadSection } from "./components/DownloadSection";
import { OpenSourceSection } from "./components/OpenSourceSection";
import { Footer } from "./components/Footer";
import { WeChatGuideModal } from "./components/WeChatGuideModal";
import "./styles/homepage.css";
const preview = new URLSearchParams(location.search).get("wechat") === "1";
function App() {
  const [guide, setGuide] = useState(preview);
  const returnFocus = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    // Direct links can arrive before React has mounted their fragment target.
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
          <DownloadSection
            wechat={preview || /MicroMessenger/i.test(navigator.userAgent)}
            onGuide={openGuide}
          />
        </main>
        <Footer />
      </div>
      {guide && <WeChatGuideModal onClose={() => setGuide(false)} />}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
