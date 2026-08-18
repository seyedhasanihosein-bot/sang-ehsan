import dotenv from 'dotenv';
dotenv.config();

export const PORT = Number(process.env.PORT) || 5000;
export const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const IS_PRODUCTION = NODE_ENV === 'production';
export const CLIENT_DIST_DIR = new URL('../../../frontend/dist', import.meta.url).pathname;
