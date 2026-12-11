import { v2 as cloudinary } from 'cloudinary';

/**
 * Configure Cloudinary SDK from environment variables and validate readiness.
 * @returns {boolean} True when all required Cloudinary credentials are present.
 */
export function configureCloudinary() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return false;
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });

  return true;
}

export function isCloudinaryConfigured() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  const placeholders = ['your_cloud_name', 'your_api_key', 'your_api_secret'];

  return Boolean(
    CLOUDINARY_CLOUD_NAME &&
      CLOUDINARY_API_KEY &&
      CLOUDINARY_API_SECRET &&
      !placeholders.includes(CLOUDINARY_CLOUD_NAME) &&
      !placeholders.includes(CLOUDINARY_API_KEY) &&
      !placeholders.includes(CLOUDINARY_API_SECRET)
  );
}

export { cloudinary };
