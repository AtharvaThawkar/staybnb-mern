import jwt from 'jsonwebtoken';
import { config } from './config.js';

export function createToken(userId) {
  return jwt.sign({ id: userId }, config.jwtSecret, { expiresIn: '7d' });
}

export function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar || '',
    favorites: user.favorites || []
  };
}
