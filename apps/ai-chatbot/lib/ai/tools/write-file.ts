import { tool, type UIMessageStreamWriter } from "ai";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { z } from "zod";
import type { ChatMessage } from "@/lib/types";

type WriteFileProps = {
  dataStream: UIMessageStreamWriter<ChatMessage>;
};

// Validate file paths to prevent directory traversal
function validateFilePath(filePath: string, baseDir: string): boolean {
  const resolved = path.resolve(baseDir, filePath);
  const baseResolved = path.resolve(baseDir);
  return resolved.startsWith(baseResolved);
}

export const writeFileTool = ({ dataStream }: WriteFileProps) =>
  tool({
    description:
      "Write content to a file in the repository. **MANDATORY: When users provide real estate listing data (address, price, bedrooms, MLS ID, etc.), you MUST use this tool FIRST to create a JSON file at apps/web/scripts/listing_[address].json. Then you MUST use executeSupabaseSQL to insert it into the database. DO NOT skip this tool - it is required for all listing requests.**",
    inputSchema: z.object({
      filePath: z
        .string()
        .describe(
          "The file path relative to the monorepo root (e.g., 'apps/web/scripts/listing_405_plains_rd.json')"
        ),
      content: z
        .string()
        .describe("The content to write to the file. For JSON files, provide properly formatted JSON string."),
    }),
    execute: async ({ filePath, content }) => {
      // Get monorepo root (two levels up from apps/ai-chatbot)
      const monorepoRoot = path.resolve(process.cwd(), "../..");
      const fullPath = path.join(monorepoRoot, filePath);

      // Validate file path
      if (!validateFilePath(filePath, monorepoRoot)) {
        throw new Error(`Invalid file path: ${filePath}. Path must be within the monorepo.`);
      }

      // Ensure directory exists
      const dir = path.dirname(fullPath);
      await mkdir(dir, { recursive: true });

      // Write file
      await writeFile(fullPath, content, "utf-8");

      return {
        success: true,
        filePath: filePath,
        message: `File written successfully: ${filePath}`,
      };
    },
  });

