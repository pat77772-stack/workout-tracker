import { prisma } from '@/lib/prisma.ts'
import { ExerciseCategory } from '@prisma/client'

async function main() {
	console.log('🌱 Начинаю заполнение базы данных...')
	// Create new data
	const exercises = [
		// LEGS
		{ name: 'Squat', category: ExerciseCategory.LEGS },
		{ name: 'Leg Press', category: ExerciseCategory.LEGS },
		{ name: 'Lunges', category: ExerciseCategory.LEGS },
		// BACK
		{ name: 'Pull-ups', category: ExerciseCategory.BACK },
		{ name: 'Dead lift', category: ExerciseCategory.BACK },
		{ name: 'Lat Pulldown', category: ExerciseCategory.BACK },

		// CHEST
		{ name: 'Bench Press', category: ExerciseCategory.CHEST },
		{ name: 'Incline Bench Press', category: ExerciseCategory.CHEST },
		{ name: 'Push-ups', category: ExerciseCategory.CHEST },
		// SHOULDERS
		{ name: 'Overhead Press', category: ExerciseCategory.SHOULDERS },
		{ name: 'Lateral Raises', category: ExerciseCategory.SHOULDERS },
		// ARMS
		{ name: 'Biceps Curl', category: ExerciseCategory.ARMS },
		{ name: 'Triceps Dips', category: ExerciseCategory.ARMS },
		// CORE
		{ name: 'Plank', category: ExerciseCategory.CORE },
		{ name: 'Crunches', category: ExerciseCategory.CORE },
	]
	await prisma.exercise.createMany({
		data: exercises,
		skipDuplicates: true,
	})
}

main()
	.catch(e => console.error(e))
	.finally(async () => await prisma.$disconnect())
