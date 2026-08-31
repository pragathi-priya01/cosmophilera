import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { validateGeminiConfig } from './services/geminiService.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import countryRoutes from './routes/countryRoutes.js';
import postRoutes from './routes/postRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { compareCountries } from './controllers/countryController.js';

// Load Env Variables
dotenv.config();

// Validate Gemini API Key Configuration
validateGeminiConfig();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for local dev and testing
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Cosmophilera server is healthy and running' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/countries', countryRoutes);
app.get('/api/compare', compareCountries);
app.use('/api/posts', postRoutes);
app.use('/api/ai', aiRoutes);

// 404 Route handler
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Cosmophilera Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
