import { connectDB } from "@/lib/db";
import { registerAdmin } from "@/controllers/authController";
import { errorResponse, successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";
import { checkRateLimit } from "@/utils/rateLimiter";

export async function POST(request) {
  return withErrorHandler(async () => {
    const limiter = checkRateLimit(`register:${request.headers.get("x-forwarded-for") || "ip"}`, {
      limit: 10,
      windowMs: 60_000,
    });

    if (!limiter.allowed) {
      return errorResponse("Too many requests", 429);
    }

    await connectDB();
    const payload = await request.json();
    const result = await registerAdmin(payload);
    return successResponse(result, "Admin registered", 201);
  });
}
