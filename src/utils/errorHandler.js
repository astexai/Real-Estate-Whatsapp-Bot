import { errorResponse } from "@/utils/apiResponse";

export async function withErrorHandler(handler) {
  try {
    return await handler();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("API Error:", error);
    return errorResponse(error.message || "Internal server error", error.status || 500);
  }
}
