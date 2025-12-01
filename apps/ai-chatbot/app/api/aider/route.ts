import { NextRequest } from "next/server";
import { spawn } from "child_process";
import path from "path";
import { auth } from "@/app/(auth)/auth";

export const runtime = "nodejs";
export const maxDuration = 300; // 5 minutes for long-running aider tasks

// Validate file paths to prevent directory traversal
function validateFilePath(filePath: string, baseDir: string): boolean {
  const resolved = path.resolve(baseDir, filePath);
  const baseResolved = path.resolve(baseDir);
  return resolved.startsWith(baseResolved);
}

export async function POST(req: NextRequest) {
  // Check authentication
  const session = await auth();
  if (!session?.user) {
    return new Response(
      JSON.stringify({ error: "Unauthorized" }),
      { status: 401, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const { task, files = [] } = await req.json();

    if (!task || typeof task !== "string") {
      return new Response(
        JSON.stringify({ error: "Task is required" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Get monorepo root (two levels up from apps/ai-chatbot)
    const monorepoRoot = path.resolve(process.cwd(), "../..");
    const webAppDir = path.join(monorepoRoot, "apps/web");

    // Validate file paths if provided
    if (files.length > 0) {
      for (const file of files) {
        if (!validateFilePath(file, webAppDir)) {
          return new Response(
            JSON.stringify({ error: `Invalid file path: ${file}` }),
            { status: 400, headers: { "Content-Type": "application/json" } }
          );
        }
      }
    }

    // Build aider command arguments
    // --yes-always: Never ask for approval (auto-approve everything)
    // --no-auto-commits: Don't auto-commit when called from UI (we'll handle commits separately if needed)
    // --model: Use Claude Sonnet 3.5 (or best available)
    const args = [
      "--yes-always", // Never prompt for approval
      "--model",
      "claude-sonnet-3.5",
      "--no-auto-commits", // Don't auto-commit from UI calls
      "--message",
      task,
      ...files, // Add specific files if provided
    ];

    // Create SSE stream
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          // Spawn aider process
          const aiderProcess = spawn("aider", args, {
            cwd: webAppDir,
            env: {
              ...process.env,
              // Use the Anthropic API key from environment
              ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || "",
            },
            stdio: ["pipe", "pipe", "pipe"],
          });

          // Stream stdout (main output)
          aiderProcess.stdout.on("data", (data) => {
            const text = data.toString();
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "output", text })}\n\n`
              )
            );
          });

          // Stream stderr (errors/progress)
          aiderProcess.stderr.on("data", (data) => {
            const text = data.toString();
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "error", text })}\n\n`
              )
            );
          });

          // Handle process completion
          aiderProcess.on("close", (code) => {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({ type: "done", code, success: code === 0 })}\n\n`
              )
            );
            controller.close();
          });

          // Handle process errors
          aiderProcess.on("error", (error) => {
            controller.enqueue(
              encoder.encode(
                `data: ${JSON.stringify({
                  type: "error",
                  error: error.message,
                })}\n\n`
              )
            );
            controller.close();
          });
        } catch (error: any) {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                type: "error",
                error: error.message || "Unknown error",
              })}\n\n`
            )
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message || "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

