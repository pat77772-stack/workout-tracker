import { authMiddleware } from '@/middleware/auth.middleware.ts'
import { Router } from 'express'

import {
	validateBody,
	validateParams,
} from '@/middleware/validate.middleware.ts'
import { TrainingPlanController } from './trainingplan.controller.ts'
import { createPlanSchema, planIdParamSchema } from './trainingplan.schema.ts'
import { TrainingPlanService } from './trainingplan.service.ts'

const router = Router()
const trainingPlanService = new TrainingPlanService()
const trainingPlanController = new TrainingPlanController(trainingPlanService)

// POST    /plans
// GET     /plans
// GET     /plans/:id
// DELETE  /plans/:id

router.post(
	'/',
	authMiddleware,
	validateBody(createPlanSchema),
	trainingPlanController.createPlan,
)
//  Get all user plans (summary list)
router.get('/', authMiddleware, trainingPlanController.getPlans)
//  Get full plan by id
router.get(
	'/:id',
	authMiddleware,
	validateParams(planIdParamSchema),
	trainingPlanController.getPlanById,
)
//  Delete plan by id
router.delete(
	'/:id',
	authMiddleware,
	validateParams(planIdParamSchema),
	trainingPlanController.deletePlan,
)
export default router
