import type { Request, Response } from 'express'
import { ExerciseService } from './exercise.service.ts'

export class ExerciseController {
	constructor(private exerciseService: ExerciseService) {}
	getAllExercises = async (req: Request, res: Response) => {
		try {
			const exercises = await this.exerciseService.getAllExercises()
			res.json(exercises)
		} catch (error) {
			console.error(error)
			res.status(500).json({ message: 'Failed to fetch exercises' })
		}
	}
}
