import app from '../src/app.js';
import { connectDatabase } from '../src/db.js';
import { config } from '../src/config.js';

export default async function handler(req, res) {
  if (!config.mongoUri || !config.jwtSecret || !config.adminEmail || !config.adminPasswordHash) {
    return res.status(500).json({ message: 'Server environment is incomplete.' });
  }
  await connectDatabase();
  return app(req, res);
}
