export const models = [
  {
    id: "claude",
    name: "Claude",
    vendor: "Anthropic",
    tags: ["深度思考", "搜索", "视觉"],
  },
  {
    id: "gpt",
    name: "GPT",
    vendor: "OpenAI",
    tags: ["深度思考", "搜索", "视觉"],
  },
  {
    id: "gemini",
    name: "Gemini",
    vendor: "Google",
    tags: ["深度思考", "搜索", "视觉"],
  },
  { id: "grok", name: "Grok", vendor: "xAI", tags: ["深度思考", "搜索"] },
  {
    id: "deepseek",
    name: "DeepSeek",
    vendor: "深度求索",
    tags: ["深度思考", "搜索"],
  },
  { id: "qwen", name: "Qwen", vendor: "阿里云", tags: ["深度思考", "视觉"] },
  { id: "kimi", name: "Kimi", vendor: "月之暗面", tags: ["深度思考", "搜索"] },
  { id: "glm", name: "GLM", vendor: "智谱", tags: ["视觉", "限免"] },
  { id: "doubao", name: "豆包", vendor: "字节跳动", tags: ["视觉", "搜索"] },
  {
    id: "minimax",
    name: "MiniMax",
    vendor: "MiniMax",
    tags: ["深度思考", "搜索"],
  },
];
export type Model = (typeof models)[number];
