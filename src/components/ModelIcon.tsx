const icons: Record<string, string> = {
  gpt: "openai.svg",
  glm: "z-ai.svg",
  claude: "claude-116.webp",
  grok: "grok-116.webp",
  gemini: "gemini-116.webp",
  doubao: "doubao-76.webp",
  qwen: "qwen-80.webp",
  kimi: "kimi-116.webp",
  openrouter: "openrouter-116.webp",
  minimax: "minimax-32.webp",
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
