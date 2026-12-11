import multer from 'multer';
import { AppError } from './errorMiddleware.js';

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const storage = multer.memoryStorage();

export const uploadBlogImage = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
    files: 1,
  },
  fileFilter(_req, file, cb) {
    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype)) {
      return cb(new AppError('Only JPEG, PNG, and WebP images are allowed.', 400));
    }
    cb(null, true);
  },
});

/**
 * Verify binary magic bytes so renamed non-image files cannot pass MIME spoofing.
 */
export function verifyImageMagicBytes(req, _res, next) {
  if (!req.file) return next();
  const buf = req.file.buffer;
  if (!buf || buf.length < 12) {
    return next(new AppError('Uploaded file is corrupted or too small.', 400));
  }

  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng =
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a;
  const isWebp =
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP';

  if (!isJpeg && !isPng && !isWebp) {
    return next(
      new AppError('Invalid image file signature. Only JPEG, PNG, and WebP files are accepted.', 400)
    );
  }

  next();
}
