import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import fs from 'fs';

import documentRoutes from './routes/documentRoutes.js';
import queryRoutes from './routes/queryRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure uploads directory exists
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// Middleware
app.use(cors()); // Allows frontend to connect securely
app.use(express.json()); // Parses incoming JSON payloads
app.use(morgan('dev')); // Logs requests to the console

// Health Check Route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'healthy', service: 'AJET Node.js API Gateway' });
});

// API Routes
app.use('/api/v1/documents', documentRoutes);
app.use('/api/v1/queries', queryRoutes);

// Global Error Handler (Must be the last middleware)
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 API Gateway running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`🔗 Connected to AI Service at ${process.env.AI_SERVICE_URL}`);
});