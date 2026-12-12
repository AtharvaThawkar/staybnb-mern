import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET || 'development-only-change-me',
  frontendUrls: (process.env.FRONTEND_URL || 'http://localhost:5173')
    .split(',').map((url) => url.trim()).filter(Boolean),
  nodeEnv: process.env.NODE_ENV || 'development'
};
