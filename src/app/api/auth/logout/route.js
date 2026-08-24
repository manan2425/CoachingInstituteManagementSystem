import { NextResponse } from "next/server";
import { successResponse } from "@/lib/api-utils";

export async function POST() {
  const response = successResponse(null, "Logged out successfully");
  response.cookies.delete("eduleap_session");
  return response;
}
