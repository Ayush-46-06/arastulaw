import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  submitContactInquiry,
  listContactInquiries,
  updateInquiryStatus,
} from '../controllers/contactController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import {
  noIndexAdminHeaders,
  validateObjectIdParam,
} from '../middleware/securityMiddleware.js';

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many contact requests. Please wait a few minutes before retrying.',
  },
});

router.post('/', contactLimiter, submitContactInquiry);
router.get('/', noIndexAdminHeaders, requireAdmin, listContactInquiries);
router.patch(
  '/:id/status',
  noIndexAdminHeaders,
  requireAdmin,
  validateObjectIdParam('id'),
  updateInquiryStatus
);

export default router;
