import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import { getCorrelationId } from '../utils/helpers/request.helpers';
import { serverConfig } from '.';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || (serverConfig.NODE_ENV === 'production' ? 'info' : 'debug'),
  format: winston.format.combine(
    winston.format.errors({ stack: true }),
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.printf(({ level, message, timestamp, stack, ...data }) => {
      return JSON.stringify({
        timestamp,
        level,
        message,
        correlationId: getCorrelationId(),
        stack,
        data
      });
    })
  ),
  transports: [
    new winston.transports.Console(),
    new DailyRotateFile({
      filename: 'logs/%DATE%-app.log',
      datePattern: 'YYYY-MM-DD',
      maxSize: '20m',
      maxFiles: '14d'
    })
  ]
});

export default logger;
