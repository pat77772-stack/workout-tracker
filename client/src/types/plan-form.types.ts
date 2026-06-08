export type SetForm = {
	reps: number
	weight: number
	// setOrder: number
}

export type ExerciseForm = {
	exerciseId: number | null
	// exerciseOrder: number
	sets: SetForm[]
}

export type DayForm = {
	// dayOrder: number
	exercises: ExerciseForm[]
}

export type PlanFormValues = {
	name: string
	days: DayForm[]
}
//THis is simple way to define form values type

// export type PlanFormValues = {
// 	name: string
// 	days: {
// 		exercises: {
// 			exerciseId: number | null
// 		}[]
// 	}[]
// }
