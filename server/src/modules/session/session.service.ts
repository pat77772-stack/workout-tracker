import { prisma } from '@/lib/prisma.ts'

export class SessionService {
	// POST /sessions/from-day/:dayId
	async startFromDay(userId: number, dayId: number) {
		// make TrainingDay → WorkoutSession
		return prisma.$transaction(async tx => {
			// 1. Load template day
			const day = await tx.trainingDay.findUnique({
				where: {
					id: dayId,
					plan: {
						userId,
					},
				},
				include: {
					exercises: {
						include: {
							sets: true,
							exercise: true,
						},
						orderBy: { exerciseOrder: 'asc' },
					},
				},
			})
			if (!day) {
				throw new Error('Training day not found')
			}
			//2.  Create WorkoutSession
			const session = await tx.workoutSession.create({
				data: {
					userId,
					planId: day.planId,
				},
			})
			// 3. Create WorkoutExercises and Sets
			for (const exercise of day.exercises) {
				const workoutExercise = await tx.workoutExercise.create({
					data: {
						sessionId: session.id,
						exerciseId: exercise.exerciseId,
						order: exercise.exerciseOrder,
						exerciseName: exercise.exercise.name,
						// reduce number of queries by creating sets in batch with nested create instead of creating them one by one in a loop
						sets: {
							create: exercise.sets.map(set => ({
								// workoutExerciseId: workoutExercise.id this is automatically set by Prisma when using nested create
								plannedReps: set.reps,
								plannedWeight: set.weight,
								actualReps: null,
								actualWeight: null,
							})),
						},
					},
				})
				// for (const set of exercise.sets) {
				// 	await tx.workoutSet.create({
				// 		data: {
				// 			workoutExerciseId: workoutExercise.id,
				// 			plannedReps: set.reps,
				// 			plannedWeight: set.weight,
				// 			actualReps: 0,
				// 			actualWeight: null,
				// 		},
				// 	})
				// }
			}

			return await tx.workoutSession.findUnique({
				where: { id: session.id },
				include: {
					exercises: {
						include: {
							sets: true,
						},
						orderBy: { order: 'asc' },
					},
				},
			})
		})
	}

	async updateSet(
		userId: number,
		setId: number,
		data: { actualReps: number; actualWeight: number | null; isDone: boolean },
	) {
		// 1. Load set with workoutExercise and session to check if it belongs to user
		const set = await prisma.workoutSet.findUnique({
			where: { id: setId },
			include: {
				workoutExercise: {
					include: {
						session: true,
					},
				},
			},
		})
		if (!set) {
			throw new Error('Set not found')
		}
		if (set.workoutExercise.session.userId !== userId) {
			throw new Error('Unauthorized')
		}
		return prisma.workoutSet.update({
			where: { id: setId },
			data,
		})
	}
	// GET /sessions/active
	async getActiveSession(userId: number) {
		return prisma.workoutSession.findFirst({
			where: {
				userId,
				endedAt: null,
			},
			orderBy: { startedAt: 'desc' },
			include: {
				exercises: {
					orderBy: { order: 'asc' },
					include: {
						sets: {
							orderBy: { id: 'asc' },
						},
					},
				},
			},
		})
	}
	// PATCH /sessions/:id/finish
	async finishSession(userId: number, sessionId: number) {
		// 1. Load session to check if it belongs to user and is active
		const session = await prisma.workoutSession.findUnique({
			where: { id: sessionId },
		})
		if (!session) {
			throw new Error('Session not found')
		}
		if (session.userId !== userId) {
			throw new Error('Unauthorized')
		}
		return prisma.workoutSession.update({
			where: { id: sessionId },
			data: { endedAt: new Date() },
		})
	}
}
