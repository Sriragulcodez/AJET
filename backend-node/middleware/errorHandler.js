/**
 * Global Error Handler Middleware
 * Catches all thrown errors and formats them into a standard JSON response.
 */
export const errorHandler = (err, req, res, next) => {
    console.error(`[Error] ${err.message}`);

    const statusCode = err.response?.status || err.status || 500;
    const message = err.response?.data?.detail || err.message || 'Internal Server Error';

    res.status(statusCode).json({
        status: 'error',
        message: message,
        // Only include stack trace in development
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};