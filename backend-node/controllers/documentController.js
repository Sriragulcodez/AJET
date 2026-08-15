import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

// Ensure fallback is secure
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

export const uploadDocument = async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ status: 'error', message: 'No file uploaded' });
    }

    try {
        // Read file into memory buffer to prevent Axios stream hanging bug
        const fileBuffer = fs.readFileSync(req.file.path);
        
        const formData = new FormData();
        formData.append('file', fileBuffer, {
            filename: req.file.originalname,
            contentType: req.file.mimetype
        });

        // Forward to FastAPI
        const response = await axios.post(`${AI_SERVICE_URL}/api/upload`, formData, {
            headers: {
                ...formData.getHeaders()
            }
        });

        // Cleanup local file after successful transmission
        if (fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        // Send successful response back to Frontend
        res.status(200).json(response.data);

    } catch (error) {
        console.error("[Axios Proxy Error]:", error.message);
        
        // Ensure local file is cleaned up even if the AI service fails
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        
        next(error);
    }
};