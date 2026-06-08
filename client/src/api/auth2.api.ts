import type { LoginDto, RegisterDto } from '../types/user'
import apiClient from './api.client'

export const authApi = {
	async me() {
		const { data } = await apiClient.get('users/me')
		return data
	},

	async registerUser(dto: RegisterDto) {
		const { data } = await apiClient.post('/users/register', dto)
		return data
	},

	async loginUser(dto: LoginDto) {
		const { data } = await apiClient.post('users/login', dto)
		return data
	},

	async logoutUser() {
		await apiClient.post('users/logout')
	},
}
