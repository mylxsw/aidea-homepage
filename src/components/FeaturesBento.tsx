import { Reveal } from "./Reveal";
import { PlanCard } from "./PlanCard";
import { MemoryCard } from "./MemoryCard";
import { ModelCard } from "./ModelCard";
export function FeaturesBento() {
  return (
    <section className="sec" id="features">
      <div className="wrap">
        <Reveal as="h2" className="h2">
          不只回答，替你完成
        </Reveal>
        <div className="bento">
          <PlanCard />
          <MemoryCard />
          <ModelCard />{" "}
        </div>
      </div>
    </section>
  );
}
