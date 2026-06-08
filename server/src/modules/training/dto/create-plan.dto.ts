// export interface CreatePlanDto {
// 	name: string
// 	daysCount: number
// }
export type SetForm = {
	reps: number
	weight: number
	// setOrder: number
}

export type ExerciseForm = {
	exerciseId: number
	// exerciseOrder: number
	sets: SetForm[]
}

export type DayForm = {
	// dayOrder: number
	exercises: ExerciseForm[]
}

export type CreatePlanDto = {
	name: string
	days: DayForm[]
}
// all order fields will be generated on backend, so no need to send them from frontend !!!
