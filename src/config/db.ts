import mongoose from 'mongoose';
import logger from './logger.config';
import { serverConfig } from '.';

export const connectDB = async (): Promise<void> => {
  if (!serverConfig.MONGO_URI) {
    logger.warn('MONGO_URI not provided. Skipping database connection.');
    return;
  }

  try {
    mongoose.set('strictQuery', true);
    logger.info('Connecting to MongoDB');
    await mongoose.connect(serverConfig.MONGO_URI);
    logger.info('MongoDB connection established');

    mongoose.connection.on('error', (error) => {
      logger.error('MongoDB runtime connection error', { error });
    });
  } catch (error) {
    logger.error('Failed to connect to MongoDB', { error });
    process.exit(1);
  }
};
