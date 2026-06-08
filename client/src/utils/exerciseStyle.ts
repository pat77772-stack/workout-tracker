import type { ExerciseCategory } from '../types/exercise.types'

// Хелпер для получения цвета в зависимости от категории
export function getCategoryStyles(category: ExerciseCategory): string {
	const styles: Record<ExerciseCategory, string> = {
		CHEST: 'bg-red-500/10 text-red-400 border-red-500/20',
		BACK: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
		LEGS: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
		SHOULDERS: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
		ARMS: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
		CORE: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
	}
	return styles[category] || 'bg-gray-500/10 text-gray-400 border-gray-500/20'
}
