import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
dotenv.config();

export const PORT = Number(process.env.PORT) || 5000;
export const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const IS_PRODUCTION = NODE_ENV === 'production';
export const TRUST_PROXY = process.env.TRUST_PROXY === '1' || process.env.TRUST_PROXY === 'true';
export const CLIENT_DIST_DIR = fileURLToPath(new URL('../../../frontend/dist', import.meta.url));
