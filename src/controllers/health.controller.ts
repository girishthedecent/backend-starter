import { Request, Response } from 'express';
import httpStatus from 'http-status';

export const healthHandler = (_req: Request, res: Response) => {
  res.status(httpStatus.OK).json({
    success: true,
    message: 'Service is healthy',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime())
  });
};
