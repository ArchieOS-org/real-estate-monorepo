import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/app/(auth)/auth";

// This API route wraps Supabase MCP calls
// In a production setup, you'd connect to the MCP server here
// For now, we'll use the Supabase client directly

export async function POST(req: NextRequest) {
  const session = await auth();
  
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { query } = await req.json();

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { error: "Query is required and must be a string" },
        { status: 400 }
      );
    }

    // Execute the query directly using postgres
    const postgres = (await import("postgres")).default;
    
    const postgresUrl = process.env.POSTGRES_URL;
    if (!postgresUrl) {
      return NextResponse.json(
        { error: "POSTGRES_URL not configured" },
        { status: 500 }
      );
    }

    const sql = postgres(postgresUrl, {
      max: 1, // Use single connection for this request
    });
    
    try {
      const result = await sql.unsafe(query);
      return NextResponse.json({ success: true, data: result });
    } catch (error: any) {
      console.error("SQL execution error:", error);
      return NextResponse.json(
        { 
          error: error.message || "Query execution failed",
          details: error.detail || error.hint || undefined
        },
        { status: 400 }
      );
    } finally {
      await sql.end();
    }
  } catch (error) {
    console.error("Supabase execute error:", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

