import { z } from 'zod';

export const createExampleValidator = z.object({
  title: z.string().trim().min(1, 'title is required').max(120, 'title must be <= 120 chars')
});

export const exampleIdParamValidator = z.object({
  id: z.string().uuid('id must be a valid UUID')
});

export const exampleListQueryValidator = z.object({
  limit: z.coerce.number().int().min(1).max(100).optional()
});
