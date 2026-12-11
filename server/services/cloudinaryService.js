import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';
import { AppError } from '../middleware/errorMiddleware.js';

/**
 * Upload an in-memory image buffer to Cloudinary via stream.
 */
export async function uploadImageBuffer(buffer, folderOverride) {
  if (!isCloudinaryConfigured()) {
    throw new AppError(
      'Cloudinary is not configured. Please add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to server/.env.',
      503
    );
  }

  const folder = folderOverride || process.env.CLOUDINARY_FOLDER || 'arastu-law/blogs';

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error || !result) {
          return reject(
            new AppError(error?.message || 'Cloudinary image upload failed.', 502)
          );
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    uploadStream.end(buffer);
  });
}

/**
 * Safely destroy an existing Cloudinary image by its public_id.
 */
export async function deleteCloudinaryImage(publicId) {
  if (!publicId || !isCloudinaryConfigured()) {
    return;
  }

  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
  } catch (err) {
    console.warn(`Cloudinary cleanup warning for ${publicId}:`, err.message);
  }
}
