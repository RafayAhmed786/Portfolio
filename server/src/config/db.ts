import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || '';

if (!MONGODB_URI) {
  throw new Error('MONGODB_URI is not defined in environment variables');
}

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected) {
    console.log('[v0] Using existing database connection');
    return;
  }

  try {
    console.log('[v0] Attempting to connect to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log('[v0] Successfully connected to MongoDB');
  } catch (error) {
    console.error('[v0] Failed to connect to MongoDB:', error);
    throw error;
  }
}

export function getConnection() {
  return mongoose.connection;
}

export default mongoose;
