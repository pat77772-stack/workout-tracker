import type { AuthRequest } from '@/middleware/auth.middleware.ts'
import type { Response } from 'express'
import type { TrainingPlanService } from './trainingplan.service.ts'

// todo: add error handling with custom error classes and error middleware
// remake rec.body and req.query like this req.body as z.infer<typeof createPlanBodySchema> and req.query as z.infer<typeof getPlansQuerySchema>

export class TrainingPlanController {
	constructor(private trainingPlanService: TrainingPlanService) {}
	createPlan = async (req: AuthRequest, res: Response): Promise<void> => {
		const userId = req.user!.userId
		const plan = await this.trainingPlanService.createPlan(req.body, userId!)
		res.status(201).json(plan)
	}
	// Получение всех планов пользователя с количеством дней
	getPlans = async (req: AuthRequest, res: Response): Promise<void> => {
		const userId = req.user!.userId
		const { limit, offset } = req.query
		const plans = await this.trainingPlanService.getUserPlans(
			userId,
			Number(limit),
			Number(offset),
		)
		res.json(plans)
	}

	// Получение конкретного плана с днями и упражнениями

	getPlanById = async (req: AuthRequest, res: Response): Promise<void> => {
		const userId = req.user!.userId
		const planId = req.params.id as unknown as number
		const plan = await this.trainingPlanService.getPlanById(userId, planId)
		if (!plan) {
			res.status(404).json({ message: 'Plan not found' })
			return
		}
		res.json(plan)
	}

	deletePlan = async (req: AuthRequest, res: Response): Promise<void> => {
		const userId = req.user!.userId
		const planId = req.params.id as unknown as number
		if (!planId) {
			res.status(400).json({ message: 'PlanID not found' })
			return
		}
		await this.trainingPlanService.deletePlan(userId, planId)
		res.status(200).json({ message: 'Plan deleted successfully' })
	}
}
