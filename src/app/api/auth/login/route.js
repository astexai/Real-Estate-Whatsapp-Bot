import { connectDB } from "@/lib/db";
import { loginAdmin } from "@/controllers/authController";
import { errorResponse, successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";
import { checkRateLimit } from "@/utils/rateLimiter";

export async function POST(request) {
  return withErrorHandler(async () => {
    const limiter = checkRateLimit(`login:${request.headers.get("x-forwarded-for") || "ip"}`, {
      limit: 20,
      windowMs: 60_000,
    });

    if (!limiter.allowed) {
      return errorResponse("Too many requests", 429);
    }

    await connectDB();
    const payload = await request.json();
    const result = await loginAdmin(payload);
    return successResponse(result, "Login successful", 200);
  });
}
