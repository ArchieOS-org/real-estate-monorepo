import { tool, type UIMessageStreamWriter } from "ai";
import postgres from "postgres";
import { z } from "zod";
import type { ChatMessage } from "@/lib/types";

type SupabaseSQLProps = {
  dataStream: UIMessageStreamWriter<ChatMessage>;
};

export const executeSupabaseSQL = ({ dataStream }: SupabaseSQLProps) =>
  tool({
    description:
      "Execute SQL queries against the Supabase database. **MANDATORY: After using writeFile to create a listing JSON file, you MUST use this tool SECOND to insert the listing into the houses table. DO NOT skip this tool - it is required for all listing requests. This tool bypasses RLS policies and has full database access.**",
    inputSchema: z.object({
      query: z
        .string()
        .describe(
          "The SQL query to execute. For INSERT statements, include all required fields matching the houses table schema. Use RETURNING clause to get the inserted record."
        ),
    }),
    execute: async ({ query }) => {
      try {
        const postgresUrl = process.env.POSTGRES_URL;
        if (!postgresUrl) {
          throw new Error("POSTGRES_URL not configured");
        }

        const sql = postgres(postgresUrl, {
          max: 1, // Use single connection for this request
          ssl: 'require',
          connect_timeout: 10,
        });

        try {
          const result = await sql.unsafe(query);
          return {
            success: true,
            data: result,
            message: "Query executed successfully",
          };
        } catch (error: any) {
          throw new Error(
            error.message || "Query execution failed"
          );
        } finally {
          await sql.end();
        }
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : String(error),
          message: "Failed to execute query",
        };
      }
    },
  });

