import type { WorkoutSession } from '../types/session.types'
import apiClient from './api.client'

export const workoutSessionApi = {
	async startSession(dayId: number): Promise<void> {
		await apiClient.post(`/sessions/from-day/${dayId}`)
	},

	async getActiveSession(): Promise<WorkoutSession> {
		const { data } = await apiClient.get(`/sessions/active`)
		return data
	},

	async updateSet(
		setId: number,
		payload: {
			actualReps: number
			actualWeight: number | null
			isDone: boolean
		},
	): Promise<void> {
		await apiClient.patch(`/sessions/sets/${setId}`, payload)
		// throw new Error('Fake error') // to test optimistic update rollback
	},

	async finishSession(sessionId: number): Promise<void> {
		await apiClient.patch(`/sessions/${sessionId}/finish`)
	},
}
