import {
	authMiddleware,
	type AuthRequest,
} from '@/middleware/auth.middleware.ts'
import { Router } from 'express'
import { UserController } from './user.controller.ts'
import { UserService } from './user.service.ts'

const router = Router()
const userService = new UserService()
const userController = new UserController(userService)

router.post('/register', userController.register)

router.post('/login', userController.login)
// test middleware
router.get('/profile', authMiddleware, (req: AuthRequest, res) => {
	res.json({ userId: req.user?.userId })
})
router.get('/me', authMiddleware, userController.getMe)
router.post('/logout', userController.logout)

export default router
