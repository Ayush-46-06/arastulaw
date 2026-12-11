import mongoose from 'mongoose';
import { AppError } from './errorMiddleware.js';

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Recursively strip MongoDB operator keys ($...) and prototype pollution keys.
 */
function cleanObject(value) {
  if (Array.isArray(value)) {
    return value.map(cleanObject);
  }
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    const cleaned = {};
    for (const [key, val] of Object.entries(value)) {
      if (FORBIDDEN_KEYS.has(key) || key.startsWith('$') || key.includes('.')) {
        continue;
      }
      cleaned[key] = cleanObject(val);
    }
    return cleaned;
  }
  return value;
}

export function sanitizeMongoInput(req, _res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = cleanObject(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    req.query = cleanObject(req.query);
  }
  if (req.params && typeof req.params === 'object') {
    req.params = cleanObject(req.params);
  }
  next();
}

export function validateObjectIdParam(paramName = 'id') {
  return (req, _res, next) => {
    const val = req.params[paramName];
    if (!mongoose.Types.ObjectId.isValid(val)) {
      return next(new AppError('Invalid resource identifier.', 400));
    }
    next();
  };
}

export function noIndexAdminHeaders(_req, res, next) {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
}
