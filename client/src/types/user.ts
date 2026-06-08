export interface RegisterDto {
	email: string
	password: string
	name?: string
}
export interface UserResponse {
	id: number
	email: string
	name?: string
	createdAt: string
}
export interface AuthResponse {
	user: UserResponse
	accessToken: string
}

export interface LoginDto {
	email: string
	password: string
}
export interface LoginResponse {
	accessToken: string
}
