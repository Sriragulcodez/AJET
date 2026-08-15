import multer from 'multer';
import path from 'path';

// Configure temporary disk storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `ajet-${uniqueSuffix}${path.extname(file.originalname)}`);
    }
});

// Filter to strictly allow only PDFs
const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only PDF files are allowed.'), false);
    }
};

const MAX_SIZE = process.env.MAX_FILE_SIZE || 15 * 1024 * 1024; // 15MB Default

export const upload = multer({
    storage: storage,
    limits: { fileSize: MAX_SIZE },
    fileFilter: fileFilter
});