import Property from "@/models/Property";
import { connectDB } from "@/lib/db";
import { requireAuth } from "@/middleware/auth";
import { errorResponse, successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";

export async function PUT(request, { params }) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();
    const payload = await request.json();
    const property = await Property.findByIdAndUpdate(params.id, payload, { new: true });
    if (!property) return errorResponse("Property not found", 404);

    return successResponse(property, "Property updated");
  });
}

export async function DELETE(request, { params }) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();
    const property = await Property.findByIdAndDelete(params.id);
    if (!property) return errorResponse("Property not found", 404);

    return successResponse({ id: params.id }, "Property deleted");
  });
}
