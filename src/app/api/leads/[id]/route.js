import Lead from "@/models/Lead";
import { connectDB } from "@/lib/db";
import { requireAuth } from "@/middleware/auth";
import { errorResponse, successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";

export async function GET(request, { params }) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();
    const lead = await Lead.findById(params.id).lean();
    if (!lead) return errorResponse("Lead not found", 404);

    return successResponse(lead, "Lead fetched");
  });
}

export async function PUT(request, { params }) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();
    const payload = await request.json();
    const lead = await Lead.findByIdAndUpdate(params.id, payload, { new: true });
    if (!lead) return errorResponse("Lead not found", 404);

    return successResponse(lead, "Lead updated");
  });
}

export async function DELETE(request, { params }) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();
    const lead = await Lead.findByIdAndDelete(params.id);
    if (!lead) return errorResponse("Lead not found", 404);

    return successResponse({ id: params.id }, "Lead deleted");
  });
}
