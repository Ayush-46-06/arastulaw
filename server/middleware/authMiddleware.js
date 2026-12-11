import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { AppError, asyncHandler } from './errorMiddleware.js';

export const requireAdmin = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new AppError('Authentication required.', 401);
  }

  const token = authHeader.slice(7).trim();
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError('JWT_SECRET is not configured on the server.', 500);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, secret);
  } catch {
    throw new AppError('Invalid or expired authentication token.', 401);
  }

  const user = await User.findById(decoded.id).select('-passwordHash');
  if (!user || user.role !== 'admin') {
    throw new AppError('Admin access required.', 403);
  }

  req.user = user;
  next();
});
