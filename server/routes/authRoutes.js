import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  getLoginCaptcha,
  login,
  getMe,
  getIntegrationStatus,
} from '../controllers/authController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { noIndexAdminHeaders } from '../middleware/securityMiddleware.js';

const router = Router();

const captchaLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many captcha requests. Please wait a moment.',
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again later.',
  },
});

router.use(noIndexAdminHeaders);
router.get('/captcha', captchaLimiter, getLoginCaptcha);
router.post('/login', authLimiter, login);
router.get('/me', requireAdmin, getMe);
router.get('/integrations', requireAdmin, getIntegrationStatus);

export default router;
