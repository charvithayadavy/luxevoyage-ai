import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import chatRouter from './src/routes/chat.js';
import { apiRateLimiter } from './src/utils/rateLimiter.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

// Body parser
app.use(express.json());

// Apply rate limiter to all API endpoints
app.use('/api', apiRateLimiter);

// Register routes
app.use('/api/chat', chatRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    advisor: 'Amelia Laurent',
    agency: 'LuxeVoyage AI'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`LuxeVoyage AI Backend Server Running on Port ${PORT}`);
  console.log(`Concierge: Amelia Laurent is ready to consult.`);
  console.log(`====================================================`);
});
