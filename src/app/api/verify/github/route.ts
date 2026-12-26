import { NextRequest, NextResponse } from "next/server";
import { checkGitHubHealth } from "@/lib/marketplace-store";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { repo?: string };
    const result = await checkGitHubHealth(body.repo || "vercel/next.js");
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to check GitHub repository" },
      { status: 400 }
    );
  }
}
