import Lead from "@/models/Lead";
import { connectDB } from "@/lib/db";
import { listLeads } from "@/controllers/leadController";
import { requireAuth } from "@/middleware/auth";
import { successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";
import { logRequest } from "@/utils/logger";

export async function GET(request) {
  return withErrorHandler(async () => {
    logRequest(request);
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();
    const data = await listLeads(new URL(request.url).searchParams);
    return successResponse(data, "Leads fetched");
  });
}

export async function POST(request) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();
    const payload = await request.json();
    const lead = await Lead.create(payload);
    return successResponse(lead, "Lead created", 201);
  });
}
