import { useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React, {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useState,
} from 'react'
import { authApi } from '../api/auth2.api'
import type { LoginDto, RegisterDto, UserResponse } from '../types/user.ts'

interface AuthContextType {
	user: UserResponse | null
	isLoading: boolean
	login: (data: LoginDto) => Promise<void>
	register: (data: RegisterDto) => Promise<void>
	logout: (skipRequest?: boolean) => Promise<void>
}

//  создаем глобальное хранилище
const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [user, setUser] = useState<UserResponse | null>(null)
	const [isLoading, setIsLoading] = useState(true)
	const queryClient = useQueryClient() // Hook to handle cache cleanup

	// При загрузке проверяем, есть ли токен и живой ли он
	useEffect(() => {
		const initAuth = async () => {
			try {
				// await new Promise(resolve => setTimeout(resolve, 3000)) // artificial delay for testing loading state
				const userData = await authApi.me()
				setUser(userData)
			} catch (err) {
				if (axios.isAxiosError(err) && err.response?.status !== 401) {
					console.error('Auth restore failed', err)
					console.warn('Guest session initiated.')
				}
			} finally {
				setIsLoading(false)
			}
		}

		initAuth()
	}, [])

	const login = useCallback(async (data: LoginDto) => {
		const response = await authApi.loginUser(data)
		setUser(response.user)
	}, [])

	const register = useCallback(async (data: RegisterDto) => {
		await authApi.registerUser(data)
		// Можно сразу залогинить или отправить на страницу логина
	}, [])

	const logout = useCallback(
		async (skipRequest = false) => {
			try {
				if (!skipRequest) {
					await authApi.logoutUser()
				}
			} catch (err) {
				console.error('Logout failed', err)
			} finally {
				setUser(null)
				queryClient.clear() // Очистка всего кэша React Query при логауте,
			}
		},
		[queryClient],
	)

	// Global unauthorized handler
	useEffect(() => {
		const handleUnauthorized = () => {
			logout(true)
		}
		// Подписываемся на глобальное событие "unauthorized", которое будет вызвано при получении 401 от API, определенного в apiClient.interceptors.response
		window.addEventListener('unauthorized', handleUnauthorized)

		return () => {
			window.removeEventListener('unauthorized', handleUnauthorized)
		}
	}, [logout])

	return (
		<AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
			{children}
		</AuthContext.Provider>
	)
}

// Хук для удобного использования
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
	const context = useContext(AuthContext)
	if (!context) throw new Error('useAuth must be used within AuthProvider')
	return context
}
