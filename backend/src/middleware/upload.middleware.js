import multer from 'multer';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const sourceDirectory = dirname(fileURLToPath(new URL('../', import.meta.url)));
export const uploadsDirectory = join(sourceDirectory, 'uploads');

const allowedTypes = new Map([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/gif', '.gif'],
]);

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter(request, file, callback) {
    const extension = file.originalname.toLowerCase().slice(file.originalname.lastIndexOf('.'));
    callback(null, allowedTypes.get(file.mimetype) === extension);
  },
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 10 },
});

export { allowedTypes };
export default upload;
