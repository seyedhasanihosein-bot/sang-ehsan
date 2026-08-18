import multer from 'multer';
import { extname, join } from 'path';
import { fileURLToPath } from 'url';
import { mkdir } from 'fs/promises';

const sourceDirectory = fileURLToPath(new URL('..', import.meta.url));
const uploadsDirectory = join(sourceDirectory, 'uploads');

const storage = multer.diskStorage({
  destination: async (request, file, callback) => {
    await mkdir(uploadsDirectory, { recursive: true });
    callback(null, uploadsDirectory);
  },
  filename: (request, file, callback) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    callback(null, `${uniqueSuffix}${extname(file.originalname)}`);
  },
});

const fileFilter = (request, file, callback) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp|svg/;
  const mimeType = allowedTypes.test(file.mimetype);
  const extension = allowedTypes.test(extname(file.originalname).toLowerCase());

  if (mimeType && extension) {
    callback(null, true);
  } else {
    callback(new Error('Only image files (jpeg, jpg, png, gif, webp, svg) are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export { upload, uploadsDirectory };
export default upload;
