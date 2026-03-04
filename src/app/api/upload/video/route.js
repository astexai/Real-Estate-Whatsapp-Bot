import { requireAuth } from "@/middleware/auth";
import { successResponse } from "@/utils/apiResponse";
import { withErrorHandler } from "@/utils/errorHandler";
import { uploadFileToCloudinary, validateUploadedFile } from "@/utils/upload";

export async function POST(request) {
  return withErrorHandler(async () => {
    const auth = await requireAuth(request);
    if (auth.error) return auth.error;

    const formData = await request.formData();
    const file = formData.get("file");

    validateUploadedFile(file, ["video/mp4", "video/quicktime", "video/webm"]);
    const result = await uploadFileToCloudinary(file, "properties/videos", "video");

    return successResponse({ url: result.secure_url, publicId: result.public_id }, "Video uploaded", 201);
  });
}
