import { tool, type UIMessageStreamWriter } from "ai";
import { spawn } from "child_process";
import path from "path";
import { z } from "zod";
import type { ChatMessage } from "@/lib/types";

type RunAiderTaskProps = {
  dataStream: UIMessageStreamWriter<ChatMessage>;
};

// Validate file paths to prevent directory traversal
function validateFilePath(filePath: string, baseDir: string): boolean {
  const resolved = path.resolve(baseDir, filePath);
  const baseResolved = path.resolve(baseDir);
  return resolved.startsWith(baseResolved);
}

export const runAiderTask = ({ dataStream }: RunAiderTaskProps) =>
  tool({
    description:
      "Use Aider to make code changes in the repository. Aider is an AI coding agent that understands the codebase structure and can make intelligent edits. This tool will execute Aider with the given task and stream its output in real-time. Aider automatically approves all changes (never asks for permission). Use this tool when the user asks you to modify code, create files, fix bugs, or make any codebase changes. **CRITICAL: ALWAYS use this tool when users provide real estate listing data and ask to create listing pages, add listings, or create files related to properties. Include the full listing data in your task description.**",
    inputSchema: z.object({
      task: z
        .string()
        .describe(
          "The coding task to perform. Be specific about what you want to change or create."
        ),
      files: z
        .array(z.string())
        .optional()
        .describe(
          "Optional: Specific files to work on. If not provided, Aider will determine which files need to be modified."
        ),
    }),
    execute: async function* ({ task, files = [] }) {
      // Get monorepo root (two levels up from apps/ai-chatbot)
      const monorepoRoot = path.resolve(process.cwd(), "../..");
      const webAppDir = path.join(monorepoRoot, "apps/web");

      // Validate file paths if provided
      if (files.length > 0) {
        for (const file of files) {
          if (!validateFilePath(file, webAppDir)) {
            throw new Error(`Invalid file path: ${file}`);
          }
        }
      }

      // Build aider command arguments
      // --yes-always: Never ask for approval (auto-approve everything)
      // --no-auto-commits: Don't auto-commit when called from UI
      // --model: Use Claude Sonnet 4.5 (correct model name for Aider)
      const args = [
        "--yes-always", // Never prompt for approval
        "--model",
        "claude-sonnet-4-5", // Correct model name format for Aider
        "--no-auto-commits", // Don't auto-commit from UI calls
        "--message",
        task,
        ...files, // Add specific files if provided
      ];

      yield {
        status: "running" as const,
        text: `Starting Aider task: ${task}`,
        output: "",
      };

      // Spawn aider process
      const aiderProcess = spawn("aider", args, {
        cwd: webAppDir,
        env: {
          ...process.env,
          ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || "",
        },
        stdio: ["pipe", "pipe", "pipe"],
      });

      let output = "";
      let errorOutput = "";
      let processFinished = false;
      let processError: Error | null = null;

      // Stream stdout in real-time
      aiderProcess.stdout.on("data", (data) => {
        const text = data.toString();
        output += text;
      });

      // Stream stderr in real-time
      aiderProcess.stderr.on("data", (data) => {
        const text = data.toString();
        errorOutput += text;
      });

      // Handle process completion
      aiderProcess.on("close", (code) => {
        processFinished = true;
        if (code !== 0) {
          processError = new Error(
            `Aider process exited with code ${code}.\n\nOutput:\n${output}\n${errorOutput ? `\nErrors:\n${errorOutput}` : ""}`
          );
        }
      });

      // Handle process errors
      aiderProcess.on("error", (error) => {
        processFinished = true;
        processError = new Error(
          `Failed to start Aider: ${error.message}. Make sure Aider is installed and available in PATH.`
        );
      });

      // Stream output as it arrives
      let lastYieldedLength = 0;
      while (!processFinished || output.length > lastYieldedLength || errorOutput.length > 0) {
        const currentOutput = output + (errorOutput ? `\n\n[Errors]\n${errorOutput}` : "");
        
        if (currentOutput.length > lastYieldedLength) {
          yield {
            status: "running" as const,
            text: currentOutput,
            output: currentOutput,
          };
          lastYieldedLength = currentOutput.length;
        }
        
        // Small delay to allow process to produce more output
        await new Promise((resolve) => setTimeout(resolve, 100));
      }

      // Final result
      if (processError) {
        throw processError;
      }

      const finalOutput = output + (errorOutput ? `\n\n[Errors]\n${errorOutput}` : "");
      yield {
        status: "success" as const,
        text: finalOutput,
        output: finalOutput,
      };
    },
  });

