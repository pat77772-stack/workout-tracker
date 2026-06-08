import axios from 'axios'

const apiClient = axios.create({
	baseURL: '/api',
	withCredentials: true, // для отправки cookie
	headers: {
		'Content-Type': 'application/json',
	},
})

export default apiClient

apiClient.interceptors.response.use(
	response => response,
	error => {
		if (error.response?.status === 401 && error.config.url !== '/users/me') {
			window.dispatchEvent(new CustomEvent('unauthorized')) // Генерируем глобальное событие при 401, чтобы другие части приложения могли на это отреагировать (например, показать модальное окно логина)
		}

		return Promise.reject(error)
	},
)
