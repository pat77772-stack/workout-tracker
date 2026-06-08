import { authMiddleware } from '@/middleware/auth.middleware.ts'
import { Router } from 'express'
import { ExerciseController } from './exercise.controller.ts'
import { ExerciseService } from './exercise.service.ts'

const router = Router()
const exerciseService = new ExerciseService()
const exerciseController = new ExerciseController(exerciseService)
router.get('/exercises', authMiddleware, exerciseController.getAllExercises)

export default router
