import dotenv from 'dotenv';
import logger from './logger.config';

type ServerConfig = {
  PORT: number;
  NODE_ENV: 'development' | 'production' | 'test';
  MONGO_URI?: string;
};

function loadEnv(): void {
  dotenv.config();
  logger.info('Environment variables loaded');
}

loadEnv();

const parsePort = (value: string | undefined): number => {
  const fallbackPort = 3001;

  if (!value) {
    return fallbackPort;
  }

  const parsedPort = Number(value);
  if (!Number.isInteger(parsedPort) || parsedPort <= 0 || parsedPort > 65535) {
    logger.warn('Invalid PORT value found. Falling back to default port 3001.', { value });
    return fallbackPort;
  }

  return parsedPort;
};

const parseNodeEnv = (value: string | undefined): ServerConfig['NODE_ENV'] => {
  if (value === 'production' || value === 'test' || value === 'development') {
    return value;
  }

  return 'development';
};

export const serverConfig: ServerConfig = {
  PORT: parsePort(process.env.PORT),
  NODE_ENV: parseNodeEnv(process.env.NODE_ENV),
  MONGO_URI: process.env.MONGO_URI
};
