// hooks/useActiveSession.ts
import { useQuery } from '@tanstack/react-query'
import { workoutSessionApi } from '../api/session.api'
import type { WorkoutSession } from '../types/session.types'

export function useActiveSession() {
	return useQuery<WorkoutSession | null>({
		queryKey: ['active-session'],
		queryFn: workoutSessionApi.getActiveSession,
		staleTime: Infinity,
	})
}
