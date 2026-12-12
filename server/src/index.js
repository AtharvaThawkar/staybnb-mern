import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config.js';
import authRoutes from './routes/auth.js';
import listingRoutes from './routes/listings.js';
import bookingRoutes from './routes/bookings.js';
import userRoutes from './routes/users.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], scriptSrc: ["'self'"], imgSrc: ["'self'", 'data:', 'https://images.unsplash.com'], styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'], fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'], connectSrc: ["'self'", 'https:', 'http://localhost:5000'] } } }));
app.use(cors({ origin(origin, callback) {
  if (!origin || config.frontendUrls.includes(origin) || config.nodeEnv !== 'production') return callback(null, true);
  return callback(new Error(`CORS blocked for origin: ${origin}`));
}, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan(config.nodeEnv === 'production' ? 'combined' : 'dev'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'Staybnb API', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));
app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/users', userRoutes);
app.use(notFound);
app.use(errorHandler);

if (!config.mongoUri) {
  console.error('MONGODB_URI is missing. Add it to server/.env before starting the API.');
  process.exit(1);
}

mongoose.connect(config.mongoUri)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(config.port, '0.0.0.0', () => console.log(`Staybnb API listening on port ${config.port}`));
  })
  .catch((error) => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
