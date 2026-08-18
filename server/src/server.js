import { config } from './config.js';
import app from './app.js';
import { connectDatabase } from './db.js';

if (!config.mongoUri || !config.jwtSecret || !config.adminEmail || !config.adminPasswordHash) {
  console.error('Missing required environment variables. Copy .env.example to .env and fill every value.');
  process.exit(1);
}
connectDatabase().then(() => app.listen(config.port, () => console.log(`API listening on :${config.port}`))).catch((error) => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
