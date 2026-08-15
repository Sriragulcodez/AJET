import express from 'express';
import { uploadDocument } from '../controllers/documentController.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Route: POST /api/v1/documents/upload
router.post('/upload', upload.single('file'), uploadDocument);

export default router;