export const ExerciseCategory = {
	CHEST: 'CHEST',
	BACK: 'BACK',
	LEGS: 'LEGS',
	SHOULDERS: 'SHOULDERS',
	ARMS: 'ARMS',
	CORE: 'CORE',
} as const

// Создаем тип из значений объекта
export type ExerciseCategory =
	(typeof ExerciseCategory)[keyof typeof ExerciseCategory]

export interface Exercise {
	id: number
	name: string
	category: ExerciseCategory
	isCustom: boolean
	createdAt: string
}
