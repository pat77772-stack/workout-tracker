import { verifyToken } from '@/utils/jwt.ts'
import type { NextFunction, Request, Response } from 'express'
// extend Request to AuthRequest add field userId
export interface AuthRequest extends Request {
	user?: { userId: number }
}

export function authMiddleware(
	req: AuthRequest, // Используем расширенный тип user + accessToken
	res: Response,
	next: NextFunction,
) {
	// if we use localStorage we pass over token throw headers.authorization
	// const authHeader = req.headers.authorization

	// if (!authHeader || !authHeader.startsWith('Bearer ')) {
	// 	return res.status(401).json({ message: 'Unauthorized' })
	// }
	// const token = authHeader.split(' ')[1]
	// // проверяем чтобы убрать ошибку token after split или
	// // const token = authHeader.split(' ')[1]! Добавляем восклицательный знак
	// ----------
	// using cookie  take token from cookie
	const token = req.cookies.accessToken
	if (!token) {
		return res.status(401).json({ message: 'Token not found' })
	}
	try {
		const decoded = verifyToken(token) as { userId: number }
		req.user = decoded
		next()
	} catch {
		return res.status(401).json({ message: 'Invalid token' })
	}
}
