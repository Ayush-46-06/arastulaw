import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { AppError, asyncHandler } from '../middleware/errorMiddleware.js';
import { isCloudinaryConfigured } from '../config/cloudinary.js';
import { isBrevoConfigured } from '../services/brevoService.js';

const CAPTCHA_TTL_MS = 5 * 60 * 1000;
const usedCaptchaNonces = new Map();

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError('JWT_SECRET is not configured on the server.', 500);
  }
  return secret;
}

function purgeExpiredNonces() {
  const now = Date.now();
  for (const [jti, expiresAt] of usedCaptchaNonces.entries()) {
    if (expiresAt <= now) {
      usedCaptchaNonces.delete(jti);
    }
  }
}

function signToken(userId) {
  return jwt.sign({ id: userId }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

export const getLoginCaptcha = asyncHandler(async (_req, res) => {
  const a = crypto.randomInt(2, 16);
  const b = crypto.randomInt(2, 16);
  const jti = crypto.randomUUID();

  const captchaToken = jwt.sign(
    {
      type: 'admin_captcha',
      answer: a + b,
      jti,
    },
    getJwtSecret(),
    { expiresIn: '5m' }
  );

  res.json({
    success: true,
    question: `${a} + ${b} = ?`,
    captchaToken,
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password, captchaToken, captchaAnswer } = req.body;

  if (!captchaToken || captchaAnswer === undefined || captchaAnswer === null || String(captchaAnswer).trim() === '') {
    throw new AppError('Please solve the math security check.', 400);
  }

  let decodedCaptcha;
  try {
    decodedCaptcha = jwt.verify(String(captchaToken), getJwtSecret());
  } catch {
    throw new AppError('Security check expired. Please solve the new math question.', 400);
  }

  purgeExpiredNonces();

  if (
    decodedCaptcha?.type !== 'admin_captcha' ||
    !decodedCaptcha.jti ||
    usedCaptchaNonces.has(decodedCaptcha.jti)
  ) {
    throw new AppError('Security check has already been used. Please refresh and try again.', 400);
  }

  // Mark challenge single-use immediately before checking answer
  usedCaptchaNonces.set(decodedCaptcha.jti, Date.now() + CAPTCHA_TTL_MS);

  const parsedAnswer = Number.parseInt(String(captchaAnswer).trim(), 10);
  if (!Number.isFinite(parsedAnswer) || parsedAnswer !== decodedCaptcha.answer) {
    throw new AppError('Incorrect math answer. Please try the new question.', 400);
  }

  if (!email || !password) {
    throw new AppError('Email and password are required.', 400);
  }

  const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select(
    '+passwordHash'
  );
  if (!user || !(await user.comparePassword(String(password)))) {
    throw new AppError('Invalid email or password.', 401);
  }

  const token = signToken(user._id);
  res.json({
    success: true,
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

export const getIntegrationStatus = asyncHandler(async (_req, res) => {
  res.json({
    success: true,
    integrations: {
      cloudinary: isCloudinaryConfigured(),
      brevo: isBrevoConfigured(),
    },
  });
});
