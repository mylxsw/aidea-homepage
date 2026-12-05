const icons: Record<string, string> = {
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

export function ModelIcon({ id, label = "" }: { id: string; label?: string }) {
  const file = icons[id];
  return file ? <img className="mlogo" src={"/brands/" + file} alt={label} /> : null;
}
