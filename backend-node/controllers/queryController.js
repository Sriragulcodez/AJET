import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

/**
 * Sends a query to the AI microservice for a specific document
 */
export const askQuestion = async (req, res, next) => {
    const { doc_id, query } = req.body;

    if (!doc_id || !query) {
        return res.status(400).json({ status: 'error', message: 'Missing doc_id or query' });
    }

    try {
        const response = await axios.post(`${AI_SERVICE_URL}/api/ask`, {
            doc_id,
            query
        });

        res.status(200).json(response.data);
    } catch (error) {
        next(error);
    }
};