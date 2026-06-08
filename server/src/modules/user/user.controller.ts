import type { AuthRequest } from '@/middleware/auth.middleware.ts'
import type { Request, Response } from 'express'
import { UserService } from './user.service.ts'

// const userService = new UserService()
export class UserController {
	constructor(private userService: UserService) {}
	register = async (req: Request, res: Response) => {
		try {
			const user = await this.userService.create(req.body)
			res.status(201).json(user)
		} catch (error: any) {
			if (error.code === 'P2002') {
				return res.status(409).json({ message: 'Email already exists' })
			}
			console.error(error)
			res.status(500).json({ message: 'Failed to create user' })
		}
	}

	login = async (req: Request, res: Response) => {
		try {
			// const { email, password } = req.body
			const { user, accessToken } = await this.userService.login(req.body)
			// token stick in Response in userService !
			// res.json(result) if we use cookie -we  don't return by JSON our token
			// install token to cookie, push it directly to client
			res.cookie('accessToken', accessToken, {
				httpOnly: true,
				secure: false,
				sameSite: 'lax',
				maxAge: 7 * 24 * 60 * 1000, // 7 days
			})
			res.status(200).json({ user })
		} catch (error) {
			res.status(401).json({ message: 'Invalid credentials' })
		}
	}
	getMe = async (req: AuthRequest, res: Response) => {
		try {
			const userId = req.user?.userId
			const user = await this.userService.findUserById(userId!)
			if (!user) {
				return res.status(404).json({ message: 'User not found' })
			}
			res.json(user)
		} catch (err) {
			res.status(500).json({ message: 'Server error' })
		}
	}
	logout = async (req: Request, res: Response) => {
		res.clearCookie('accessToken', {
			httpOnly: true,
			secure: false,
			sameSite: 'lax',
		})
		res.status(200).json({ message: 'Logged out successfully' })
	}
}
