import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';

import { connectDatabase } from './config/db.js';
import {
  configureCloudinary,
  isCloudinaryConfigured,
} from './config/cloudinary.js';
import { isBrevoConfigured } from './services/brevoService.js';
import authRoutes from './routes/authRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import seoRoutes from './routes/seoRoutes.js';
import { sanitizeMongoInput } from './middleware/securityMiddleware.js';
import { notFoundHandler, errorHandler } from './middleware/errorMiddleware.js';

const app = express();
const PORT = process.env.PORT || 5001;

app.set('trust proxy', 1);
app.disable('x-powered-by');
configureCloudinary();

const allowedOrigins = new Set(
  [
    ...(process.env.CLIENT_URL || 'http://localhost:5173').split(','),
    process.env.SITE_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : null,
  ]
    .filter(Boolean)
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean)
);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    frameguard: { action: 'deny' },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'https://res.cloudinary.com'],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        frameAncestors: ["'none'"],
      },
    },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      const normalized = origin ? origin.replace(/\/+$/, '') : '';
      if (!origin || allowedOrigins.has(normalized)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  })
);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 250,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please slow down briefly.',
  },
});

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(sanitizeMongoInput);
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Ensure DB connection is ready on serverless platforms (e.g. Vercel)
app.use(async (req, _res, next) => {
  if (req.path === '/robots.txt') return next();
  try {
    await connectDatabase();
    next();
  } catch (err) {
    next(err);
  }
});

app.use('/', seoRoutes);

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    dbConnected: mongoose.connection.readyState === 1,
    cloudinaryConfigured: isCloudinaryConfigured(),
    brevoConfigured: isBrevoConfigured(),
  });
});

app.use('/api', apiLimiter);
app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/contact', contactRoutes);

// In production (or when SERVE_CLIENT=true), serve built React app after live SEO & API routes
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDistDir = path.resolve(__dirname, '../client/dist');
if (
  process.env.VERCEL !== '1' &&
  (process.env.NODE_ENV === 'production' || process.env.SERVE_CLIENT === 'true') &&
  fs.existsSync(clientDistDir)
) {
  app.use(express.static(clientDistDir, { index: false }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(clientDistDir, 'index.html'));
  });
}

app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24) {
    console.warn('[Security Warning] JWT_SECRET should be at least 24 characters long.');
  }
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`Arastu Law API running on http://localhost:${PORT}`);
  });
}

if (process.env.VERCEL !== '1') {
  startServer().catch((err) => {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  });
}

export default app;
