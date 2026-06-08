import type { AuthRequest } from '@/middleware/auth.middleware.ts'
import { asyncHandler } from '@/utils/asyncHandler.ts'
import type { Response } from 'express'
import type z from 'zod'
import type {
	finishSessionParamsSchema,
	startFromDayParamsSchema,
	updateSetBodySchema,
	updateSetParamsSchema,
} from './session.schema.ts'
import { SessionService } from './session.service.ts'

export class SessionController {
	constructor(private sessionService: SessionService) {}
	startFromDay = asyncHandler(async (req: AuthRequest, res: Response) => {
		// 1. validate params with zod in route middleware
		// 2.we use asyncHandler to catch errors and pass them to error.middleware, so we don't need try-catch block here, we can just throw errors and they will be handled by error.middleware
		const userId = req.user!.userId

		const { dayId } = req.params as unknown as z.infer<
			typeof startFromDayParamsSchema
		>
		const session = await this.sessionService.startFromDay(userId, dayId)

		res.status(201).json(session)
	})
	// instead of using next code without asyncHandler -->

	// 		const parseResult = startFromDayParamsSchema.safeParse(req.body)
	// 		if (!parseResult.success) {
	// 			res.status(400).json({
	// 				message: 'Invalid request body',
	// 				errors: parseResult.error.flatten(),
	// 			})
	// 			return
	// 		}
	// 		const { dayId } = parseResult.data
	// 		try {
	// 			const session = await this.sessionService.startFromDay(userId, dayId)
	// 			res.status(201).json(session)
	// 		} catch (error) {
	// 			if (error instanceof Error) {
	// 				res.status(400).json({ message: error.message })
	// 			} else {
	// 				res.status(500).json({ message: 'Internal server error' })
	// 			}
	// 		}
	// 	}
	updateSet = asyncHandler(async (req: AuthRequest, res: Response) => {
		const userIs = req.user!.userId
		const { setId } = req.params as unknown as z.infer<
			typeof updateSetParamsSchema
		>
		const body = req.body as z.infer<typeof updateSetBodySchema>
		const updated = await this.sessionService.updateSet(userIs, setId, body)
		res.json(updated)
	})

	getActiveSession = asyncHandler(async (req: AuthRequest, res: Response) => {
		const userId = req.user!.userId
		const session = await this.sessionService.getActiveSession(userId)
		res.json(session) //  can be null → frontend decides what to do
	})

	finishSession = asyncHandler(async (req: AuthRequest, res: Response) => {
		const userId = req.user!.userId
		const { id } = req.params as unknown as z.infer<
			typeof finishSessionParamsSchema
		>
		const updated = await this.sessionService.finishSession(userId, id)
		res.json(updated)
	})
}
