import { prisma } from '@/lib/prisma.ts'

// take dto from schema and use it in service for type safety and autocompletion !!!
import type { CreatePlanDto } from './trainingplan.schema.ts'

export class TrainingPlanService {
	async createPlan(dto: CreatePlanDto, userId: number) {
		const { name, days } = dto
		// There is validation data in service if we not use Zod for validation
		// if (!name) throw new Error('Name is required')
		// if (!days.length) throw new Error('At least one day required')

		// days.forEach(day => {
		// 	if (!day.exercises.length) {
		// 		throw new Error('Day must have exercises')
		// 	}

		// day.exercises.forEach(ex => {
		// 	if (!ex.exerciseId) {
		// 		throw new Error('ExerciseId required')
		// 	}

		// 		if (!ex.sets.length) {
		// 			throw new Error('Exercise must have sets')
		// 		}
		// 	})
		// })
		return prisma.trainingPlan.create({
			data: {
				name,
				userId,
				days: {
					create: days.map((day, dayIndex) => ({
						dayOrder: dayIndex + 1,

						exercises: {
							create: day.exercises.map((ex, exIndex) => ({
								exerciseId: ex.exerciseId!,
								exerciseOrder: exIndex + 1,

								sets: {
									create: ex.sets.map((set, setIndex) => ({
										reps: set.reps,
										weight: set.weight,
										setOrder: setIndex + 1,
									})),
								},
							})),
						},
					})),
				},
			},
			include: {
				days: {
					include: {
						exercises: {
							include: {
								sets: true,
							},
						},
					},
				},
			},
		})
	}

	// Получение всех планов пользователя и количество  дней
	// pagination with limit and offset and order by createdAt desc
	async getUserPlans(userId: number, limit: number, offset: number) {
		const plans = await prisma.trainingPlan.findMany({
			where: { userId },
			orderBy: { createdAt: 'desc' }, // order by createdAt desc,it's needed for pagination to work correctly
			take: limit,
			skip: offset,
			select: {
				id: true,
				name: true,
				createdAt: true,
				_count: {
					select: {
						days: true,
					},
				},
			},
		})
		// rename _count.days for frontend to daysCount and return only needed fields
		return plans.map(plan => ({
			id: plan.id,
			name: plan.name,
			createdAt: plan.createdAt,
			daysCount: plan._count.days,
		}))
	}
	async getPlanById(userId: number, planId: number) {
		const plan = await prisma.trainingPlan.findFirst({
			where: { id: planId, userId },
			include: {
				days: {
					orderBy: {
						dayOrder: 'asc',
					},
					include: {
						exercises: {
							orderBy: { exerciseOrder: 'asc' },
							include: {
								exercise: {
									select: {
										id: true,
										name: true,
										category: true,
										isCustom: true,
									},
								},
								sets: {
									orderBy: { setOrder: 'asc' },
								},
							},
						},
					},
				},
			},
		})
		if (!plan) {
			throw new Error('Plan not found')
		}
		// Transform data to match frontend needs
		return plan
	}
	async deletePlan(userId: number, planId: number) {
		const result = await prisma.trainingPlan.deleteMany({
			where: { id: planId, userId },
		})
		if (result.count === 0) {
			throw new Error('Plan not found')
		}
		return { deletedCount: result.count }
	}
}
//
