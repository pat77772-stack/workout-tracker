export interface WorkoutSet {
	id: number
	plannedReps: number
	plannedWeight: number | null
	actualReps: number
	actualWeight: number | null
	isDone: boolean
}

export interface WorkoutExercise {
	id: number
	exerciseName: string
	order: number
	sets: WorkoutSet[]
}

export interface WorkoutSession {
	id: number
	startedAt: string
	endedAt: string | null
	exercises: WorkoutExercise[]
}
