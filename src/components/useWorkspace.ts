import { useState, useEffect, useRef } from "react";
import { models, type Model } from "../data/models";
export function useWorkspace() {
  const [model, setModel] = useState(models[0]);
  const [preferred, setPreferred] = useState({
    think: true,
    search: true,
    tools: true,
  });
  const supported = {
    think: model.tags.includes("深度思考"),
    search: model.tags.includes("搜索"),
    tools: true,
  };
  const enabled = {
    think: preferred.think && supported.think,
    search: preferred.search && supported.search,
    tools: preferred.tools,
  };
  const [steps, setSteps] = useState<Record<string, boolean>>({});
  const [generating, setGenerating] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function select(model: Model) {
    setModel(model);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGenerating(true);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setGenerating(false), 700);
    }
  }
  function toggle(key: keyof typeof preferred) {
    setPreferred((p) => ({ ...p, [key]: !p[key] }));
  }
  return {
    model,
    select,
    supported,
    enabled,
    toggle,
    steps,
    setSteps,
    generating,
  };
}
export type WorkspaceState = ReturnType<typeof useWorkspace>;
