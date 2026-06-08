import { z } from 'zod'

export const startFromDayParamsSchema = z.object({
	dayId: z.coerce
		.number({
			required_error: 'Day ID is required',
			invalid_type_error: 'Day ID must be a number',
		})
		.int('Day ID must be an integer')
		.positive('Day ID must be positive'),
})
export const updateSetParamsSchema = z.object({
	setId: z.coerce.number({
		required_error: 'Set ID is required',
	}),
})
export const updateSetBodySchema = z.object({
	actualReps: z
		.number({
			required_error: 'Actual reps is required',
			invalid_type_error: 'Actual reps must be a number',
		})
		.int('Actual reps must be an integer')
		.min(0, 'Actual reps must be a positive number'),
	actualWeight: z
		.number({
			required_error: 'Actual weight is required',
			invalid_type_error: 'Actual weight must be a number',
		})
		.min(0, 'Actual weight must be a positive number')
		.nullable(),
	isDone: z.boolean({
		required_error: 'isDone is required',
		invalid_type_error: 'isDone must be a boolean',
	}),
})

export const finishSessionParamsSchema = z.object({
	id: z.coerce.number(),
})
