import { useState } from "react";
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
            onGuide={() => setGuide(true)}
          />
        </main>
        <Footer />
      </div>
      {guide && <WeChatGuideModal onClose={() => setGuide(false)} />}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
