export const models = [
  {
    id: "claude",
    name: "Claude",
    vendor: "Anthropic",
  },
  {
    id: "gpt",
    name: "GPT",
    vendor: "OpenAI",
  },
  {
    id: "gemini",
    name: "Gemini",
    vendor: "Google",
  },
  { id: "grok", name: "Grok", vendor: "xAI" },
  {
    id: "deepseek",
    name: "DeepSeek",
    vendor: "深度求索",
  },
  { id: "qwen", name: "Qwen", vendor: "阿里云" },
  { id: "kimi", name: "Kimi", vendor: "月之暗面" },
  { id: "glm", name: "GLM", vendor: "智谱 Z.AI" },
  { id: "doubao", name: "豆包", vendor: "字节跳动" },
  {
    id: "minimax",
    name: "MiniMax",
    vendor: "MiniMax",
  },
];
export type Model = (typeof models)[number];
