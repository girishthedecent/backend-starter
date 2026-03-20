import { NextFunction, Request, Response } from 'express';
import { ZodError, ZodTypeAny } from 'zod';
import logger from '../config/logger.config';

type ValidatorTarget = 'body' | 'params' | 'query';

const parseValidationError = (error: unknown) => {
  if (error instanceof ZodError) {
    return error.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message
    }));
  }

  return [{ message: 'Unknown validation error' }];
};

const makeValidator = (schema: ZodTypeAny, target: ValidatorTarget) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      logger.info(`Validating request ${target}`);
      const parsed = await schema.parseAsync(req[target]);
      req[target] = parsed;
      next();
    } catch (error) {
      logger.error(`Request ${target} is invalid`, { error });
      res.status(400).json({
        success: false,
        message: `Invalid request ${target}`,
        errors: parseValidationError(error)
      });
    }
  };
};

export const validateRequestBody = (schema: ZodTypeAny) => makeValidator(schema, 'body');
export const validateRequestParams = (schema: ZodTypeAny) => makeValidator(schema, 'params');
export const validateQueryParams = (schema: ZodTypeAny) => makeValidator(schema, 'query');
