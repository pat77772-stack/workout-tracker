import { Router } from 'express'

import { authMiddleware } from '@/middleware/auth.middleware.ts'
import {
	validateBody,
	validateParams,
} from '@/middleware/validate.middleware.ts'
import { SessionController } from './session.controller.ts'
import {
	finishSessionParamsSchema,
	startFromDayParamsSchema,
	updateSetBodySchema,
	updateSetParamsSchema,
} from './session.schema.ts'
import { SessionService } from './session.service.ts'
const router = Router()
const sessionService = new SessionService()
const sessionController = new SessionController(sessionService)

router.post(
	'/from-day/:dayId',
	authMiddleware,
	validateParams(startFromDayParamsSchema),
	sessionController.startFromDay,
)

router.patch(
	'/sets/:setId',
	authMiddleware,
	validateParams(updateSetParamsSchema),
	validateBody(updateSetBodySchema),
	sessionController.updateSet,
)

router.get('/active', authMiddleware, sessionController.getActiveSession)

router.patch(
	'/:id/finish',
	authMiddleware,
	validateParams(finishSessionParamsSchema),
	sessionController.finishSession,
)
export default router
