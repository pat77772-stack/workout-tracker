import { AxiosError } from 'axios'

export function getApiErrorMessage(error: unknown): string {
	if (error instanceof AxiosError) {
		const data = error.response?.data

		// Zod validation error
		if (data?.error?.issues?.length) {
			return data.error.issues[0].message
		}

		// Normal backend message
		if (data?.message) {
			return data.message
		}
	}

	return 'Something went wrong'
}
