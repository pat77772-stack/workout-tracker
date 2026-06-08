import { prisma } from '@/lib/prisma.ts'

export class ExerciseService {
	async getAllExercises() {
		return await prisma.exercise.findMany({
			orderBy: { name: 'asc' },
		})
	}
}
