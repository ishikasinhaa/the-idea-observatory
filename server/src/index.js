import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import projectsRouter from './routes/projects.js';
import contactRouter from './routes/contact.js';
import { portfolioData } from './data/content.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// API Routes
app.use('/api/projects', projectsRouter);
app.use('/api/contact', contactRouter);

// GET /api/content - full canonical portfolio payload
app.get('/api/content', (req, res) => {
  res.json({
    success: true,
    data: portfolioData
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    observatory: 'THE_IDEA_OBSERVATORY',
    timestamp: new Date().toISOString()
  });
});

// Centralized 404 for unknown API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'API endpoint not found.'
  });
});

// Centralized error handler
app.use((err, req, res, _next) => {
  console.error('[Server Error]:', err.message);
  res.status(500).json({
    success: false,
    error: 'An unexpected server error occurred.'
  });
});

export default app;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`[The Idea Observatory API] Listening at http://localhost:${PORT}`);
  });
}
