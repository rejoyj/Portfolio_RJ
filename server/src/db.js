import mongoose from 'mongoose';
import { config } from './config.js';

let connectionPromise;
export function connectDatabase() {
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose.connection);
  if (!connectionPromise) connectionPromise = mongoose.connect(config.mongoUri);
  return connectionPromise;
}
