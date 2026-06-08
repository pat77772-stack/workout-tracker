import { prisma } from '@/lib/prisma.ts'
import { generateToken } from '@/utils/jwt.ts'
import bcrypt from 'bcrypt'
import type { CreateUserDto } from './dto/create-user.dto.ts'
import type { LoginUserDto } from './dto/login-user.dto.ts'

export class UserService {
	async create(dto: CreateUserDto) {
		const hashedPassword = await bcrypt.hash(dto.password, 10)

		return prisma.user.create({
			data: {
				email: dto.email,
				password: hashedPassword,
				name: dto.name ?? null,
			},
			select: {
				id: true,
				email: true,
				name: true,
				createdAt: true,
			},
		})
	}

	async login(dto: LoginUserDto) {
		const user = await prisma.user.findUnique({
			where: { email: dto.email },
		})
		if (!user) {
			throw new Error('Invalid credential')
		}
		const isValid = bcrypt.compare(dto.password, user.password)
		if (!isValid) {
			throw new Error('Invalid credentials')
		}
		// by login we form new token and attach it in response
		const token = generateToken(user.id)
		return {
			// 2 fields accessToken, user !! the same as in AuthResponse in frontend
			accessToken: token,
			user: { id: user.id, email: user.email, name: user.name },
		}
	}
	async findUserById(id: number) {
		return await prisma.user.findUnique({
			where: { id },
			select: {
				id: true,
				email: true,
				name: true,
				createdAt: true,
			},
		})
	}
}
