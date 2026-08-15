import axios from 'axios';

// Connect exactly to your Node.js API Gateway
const API_BASE_URL = 'http://localhost:3000/api/v1';

export const uploadPdf = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    // Axios handles the multipart/form-data headers automatically here
    const response = await axios.post(`${API_BASE_URL}/documents/upload`, formData);
    return response.data;
};

export const askQuestion = async (docId, query) => {
    const response = await axios.post(`${API_BASE_URL}/queries/ask`, {
        doc_id: docId,
        query: query
    });
    return response.data;
};