const icons: Record<string, string> = {
  gpt: "openai.svg",
  glm: "z-ai.svg",
  claude: "claude.png",
  grok: "grok.jpg",
  gemini: "gemini.png",
  doubao: "doubao.png",
  qwen: "qwen.png",
  kimi: "kimi.png",
  openrouter: "openrouter.png",
  minimax: "minimax.png",
  deepseek: "deepseek.svg",
};

const vendorLabels: Record<string, string> = {
  gpt: "OpenAI 厂商标识",
  glm: "智谱 Z.AI 厂商标识",
};

export function ModelIcon({ id, label = "" }: { id: string; label?: string }) {
  const file = icons[id];
  const vendor = vendorLabels[id];
  return file ? <img className="mlogo" src={"/brands/" + file} alt={label} title={vendor} /> : null;
}
