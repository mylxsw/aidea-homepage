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
    </SiteLayout>
  );
}
