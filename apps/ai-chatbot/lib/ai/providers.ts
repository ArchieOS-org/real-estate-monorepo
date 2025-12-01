import { createAnthropic } from "@ai-sdk/anthropic";
import {
  customProvider,
  extractReasoningMiddleware,
  wrapLanguageModel,
} from "ai";
import { isTestEnvironment } from "../constants";

function createAnthropicProvider() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  
  if (!apiKey && !isTestEnvironment) {
    console.error("ANTHROPIC_API_KEY is not set. Please set it in your .env.local file.");
    throw new Error(
      "ANTHROPIC_API_KEY is not set. Please set it in your .env.local file."
    );
  }

  try {
    const anthropic = createAnthropic({
      apiKey: apiKey || "",
    });

    return customProvider({
      languageModels: {
        "chat-model": anthropic("claude-opus-4-1-20250805"),
        "chat-model-reasoning": wrapLanguageModel({
          model: anthropic("claude-sonnet-4-5-20250929"),
          middleware: extractReasoningMiddleware({ tagName: "think" }),
        }),
        "title-model": anthropic("claude-3-5-haiku-20241022"),
        "artifact-model": anthropic("claude-sonnet-4-5-20250929"),
      },
    });
  } catch (error) {
    console.error("Error creating Anthropic provider:", error);
    throw error;
  }
}

export const myProvider = isTestEnvironment
  ? (() => {
      const {
        artifactModel,
        chatModel,
        reasoningModel,
        titleModel,
      } = require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "chat-model-reasoning": reasoningModel,
          "title-model": titleModel,
          "artifact-model": artifactModel,
        },
      });
    })()
  : createAnthropicProvider();
