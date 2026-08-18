import { Router } from 'express';
import { upload, uploadFile } from '../controllers/uploads.controller.js';

const uploadRouter = Router();

uploadRouter.post('/', upload.single('file'), uploadFile);

export default uploadRouter;
