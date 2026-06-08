// PlansPage item interface
export interface PlanListItem {
	id: number
	name: string
	createdAt: string
	daysCount: number
}
// incoming data from backend for PlansPage
export interface Plan {
	id: number
	name: string
	userId: number
	createdAt: string
	updatedAt: string
	days: Day[]
}
export interface Day {
	id: number
	dayOrder: number
}

// incoming data from backend for PlanDetailsPage
export interface Set {
	id: number
	reps: number
	weight: number
	setOrder: number
}

export interface ExerciseInfo {
	id: number
	name: string
	category: string
	isCustom: boolean
}

export interface ExerciseInPlan {
	id: number
	exerciseOrder: number
	exercise: ExerciseInfo // ← detailed data for exercise
	sets: Set[]
}

export interface Day {
	id: number
	dayOrder: number
	exercises: ExerciseInPlan[]
}

export interface PlanFull {
	id: number
	name: string
	createdAt: string
	days: Day[]
}

// for old PlanForm
export type CreatePlanDto = {
	name: string
	daysCount: number
}
