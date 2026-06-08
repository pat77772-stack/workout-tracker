import type { NextFunction, Request, Response } from 'express'

export const errorMiddleware = (
	err: Error,
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	console.error(err.stack)

	if (err.message === 'NOT_FOUND') {
		res.status(404).json({ message: 'Resource not found' })
		return
	}

	if (err.name === 'ZodError') {
		res.status(400).json({ message: 'Validation error', error: err })
		return
	}

	res.status(500).json({ message: 'Internal server error' })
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
