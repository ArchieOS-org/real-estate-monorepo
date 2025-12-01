export const DEFAULT_CHAT_MODEL: string = "chat-model"; // Claude Opus 4.1

export type ChatModel = {
  id: string;
  name: string;
  description: string;
};

export const chatModels: ChatModel[] = [
  {
    id: "chat-model",
    name: "Claude Opus 4.1",
    description: "Our most capable model - excels at complex reasoning and coding tasks",
  },
  {
    id: "chat-model-reasoning",
    name: "Claude Sonnet 4.5",
    description:
      "Our best model for real-world agents and coding with extended thinking",
  },
];
