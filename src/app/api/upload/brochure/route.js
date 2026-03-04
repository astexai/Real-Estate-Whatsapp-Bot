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

    validateUploadedFile(file, ["application/pdf"]);
    const result = await uploadFileToCloudinary(file, "properties/brochures", "raw");

    return successResponse({ url: result.secure_url, publicId: result.public_id }, "Brochure uploaded", 201);
  });
}
