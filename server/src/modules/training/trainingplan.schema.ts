import { z } from 'zod'
// Build schema bottom-up (important) because of nested structures

export const setSchema = z.object({
	reps: z.number().int().min(1, 'Reps must be at least 1'),
	weight: z.number().min(0, 'Weight cannot be negative'),
})
export const exerciseSchema = z.object({
	exerciseId: z.number().int().positive('ExerciseId is required'),

	sets: z.array(setSchema).min(1, 'Exercise must have at least one set'),
})

export const daySchema = z.object({
	exercises: z
		.array(exerciseSchema)
		.min(1, 'Day must have at least one exercise'),
})

export const createPlanSchema = z.object({
	name: z
		.string()
		.min(1, 'Plan name is required')
		.max(100, 'Plan name too long'),

	days: z.array(daySchema).min(1, 'Plan must have at least one day'),
})

//  we hand validated dto to zod for type inference, so we can use it in controller and service without worrying about types
export type CreatePlanDto = z.infer<typeof createPlanSchema>

// ------------------------------------------------
// For params validation
export const planIdParamSchema = z.object({
	id: z.coerce
		.number({
			required_error: 'Plan ID is required',
			invalid_type_error: 'Plan ID must be a number',
		})
		.int('Plan ID must be an integer')
		.positive('Plan ID must be positive'),
})
