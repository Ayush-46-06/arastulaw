import { Router } from 'express';
import {
  getPublishedBlogs,
  getBlogBySlug,
  getAllBlogsAdmin,
  getBlogByIdAdmin,
  uploadInlineOrCoverImage,
  createBlog,
  updateBlog,
  toggleBlogStatus,
  deleteBlog,
} from '../controllers/blogController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import {
  uploadBlogImage,
  verifyImageMagicBytes,
} from '../middleware/uploadMiddleware.js';
import {
  noIndexAdminHeaders,
  validateObjectIdParam,
} from '../middleware/securityMiddleware.js';

const router = Router();

// Admin endpoints (placed before /:slug so static segments don't collide)
router.get('/admin/all', noIndexAdminHeaders, requireAdmin, getAllBlogsAdmin);
router.get(
  '/admin/:id',
  noIndexAdminHeaders,
  requireAdmin,
  validateObjectIdParam('id'),
  getBlogByIdAdmin
);
router.post(
  '/upload-image',
  noIndexAdminHeaders,
  requireAdmin,
  uploadBlogImage.single('image'),
  verifyImageMagicBytes,
  uploadInlineOrCoverImage
);
router.post(
  '/',
  noIndexAdminHeaders,
  requireAdmin,
  uploadBlogImage.single('coverImage'),
  verifyImageMagicBytes,
  createBlog
);
router.put(
  '/:id',
  noIndexAdminHeaders,
  requireAdmin,
  validateObjectIdParam('id'),
  uploadBlogImage.single('coverImage'),
  verifyImageMagicBytes,
  updateBlog
);
router.patch(
  '/:id/status',
  noIndexAdminHeaders,
  requireAdmin,
  validateObjectIdParam('id'),
  toggleBlogStatus
);
router.delete(
  '/:id',
  noIndexAdminHeaders,
  requireAdmin,
  validateObjectIdParam('id'),
  deleteBlog
);

// Public endpoints
router.get('/', getPublishedBlogs);
router.get('/:slug', getBlogBySlug);

export default router;
