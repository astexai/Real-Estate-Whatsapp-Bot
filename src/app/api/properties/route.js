import Property from "@/models/Property";
import { connectDB } from "@/lib/db";
import { requireAuth } from "@/middleware/auth";
import { successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";

export async function GET() {
  return withErrorHandler(async () => {
    await connectDB();
    const properties = await Property.find({}).sort({ createdAt: -1 }).lean();
    return successResponse(properties, "Properties fetched");
  });
}

export async function POST(request) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    await connectDB();
    const payload = await request.json();
    const property = await Property.create(payload);
    return successResponse(property, "Property created", 201);
  });
}
