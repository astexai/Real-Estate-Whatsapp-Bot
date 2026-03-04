import cloudinary from "@/lib/cloudinary";

export function validateUploadedFile(file, allowedMimeTypes) {
  if (!file) {
    throw new Error("File is required");
  }

  if (!allowedMimeTypes.includes(file.type)) {
    throw new Error("Unsupported file type");
  }
}

export async function uploadFileToCloudinary(file, folder, resourceType = "auto") {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) return reject(error);
        return resolve(result);
      }
    );

    stream.end(buffer);
  });
}
