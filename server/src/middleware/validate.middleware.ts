import type { NextFunction, Request, Response } from 'express'
import { ZodSchema } from 'zod'

// 1. validation middleware using Zod schemas for request body
export const validateBody =
	(schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
		const result = schema.safeParse(req.body)

		if (!result.success) {
			return next(result.error)
		}
		req.body = result.data
		next()
	}

// 2. middleware for params validation (like :id)
export const validateParams =
	(schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
		const result = schema.safeParse(req.params)
		if (!result.success) {
			return next(result.error)
		}
		req.params = result.data
		next()
	}
// 3. middleware for query validation (like ?page=2&limit=20)
export const validateQuery =
	(schema: ZodSchema) => (req: Request, _res: Response, next: NextFunction) => {
		const result = schema.safeParse(req.query)
		if (!result.success) {
			return next(result.error)
		}
		req.query = result.data
		next()
	}
