import type { NextFunction, Request, RequestHandler, Response } from 'express'

export const asyncHandler = (fn: RequestHandler): RequestHandler => {
	return (req: Request, res: Response, next: NextFunction) => {
		Promise.resolve(fn(req, res, next)).catch(next)
	}
}
// !!!
// express understands errors only when they are passed to next(error)
// Express does not handle async errors and rejected Promises.
// asyncHandler converts them into Express-style errors.
// errorMiddleware catches all those errors and sends proper HTTP responses.
// Zod errors are caught there too.

// Controller (async)
//       ↓ throws
// asyncHandler
//       ↓ next(error)
// Express
//       ↓
// errorMiddleware
//       ↓
// HTTP response
