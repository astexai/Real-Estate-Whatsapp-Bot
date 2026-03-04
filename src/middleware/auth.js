import { errorResponse } from "@/utils/apiResponse";
import { verifyToken } from "@/utils/jwt";

export function getTokenFromRequest(request) {
  const header = request.headers.get("authorization") || "";
  if (header.startsWith("Bearer ")) return header.replace("Bearer ", "");

  const cookieToken = request.cookies.get("token")?.value;
  return cookieToken || null;
}

export async function requireAuth(request) {
  const token = getTokenFromRequest(request);
  if (!token) {
    return { error: errorResponse("Unauthorized", 401) };
  }

  try {
    const payload = verifyToken(token);
    return { user: payload };
  } catch {
    return { error: errorResponse("Invalid or expired token", 401) };
  }
}
