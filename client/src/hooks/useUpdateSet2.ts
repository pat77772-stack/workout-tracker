import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-hot-toast'
import { workoutSessionApi } from '../api/session.api'
import type { WorkoutSession } from '../types/session.types'
import { getApiErrorMessage } from '../utils/getErrorMessageFromApi'

export function useUpdateSet() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({
			setId,
			payload,
		}: {
			setId: number
			payload: {
				actualReps: number
				actualWeight: number | null
				isDone: boolean
			}
		}) => workoutSessionApi.updateSet(setId, payload),

		//  optimistic update before the mutationFn runs !!
		onMutate: async ({ setId, payload }) => {
			await queryClient.cancelQueries({ queryKey: ['active-session'] }) // cancel any outgoing refetch (so they don't overwrite our optimistic update)

			// safe previous value to rollback if needed
			const previousSession = queryClient.getQueryData<WorkoutSession>([
				'active-session',
			])
			// Perform optimistic update by directly manipulating the cached session data
			queryClient.setQueryData<WorkoutSession>(['active-session'], old => {
				if (!old) return old

				return {
					...old,
					exercises: old.exercises.map(ex => ({
						...ex,
						sets: ex.sets.map(s =>
							s.id === setId
								? {
										...s,
										actualReps: payload.actualReps,
										actualWeight: payload.actualWeight,
										isDone: payload.isDone,
									}
								: s,
						),
					})),
				}
			})
			// pass the previous session data to the context for potential rollback in onError
			return { previousSession }
		},

		//  ROLLBACK IF ERROR
		onError: (_err, _vars, context) => {
			if (context?.previousSession) {
				queryClient.setQueryData(['active-session'], context.previousSession)
			}
			// we use helper function to extract error message from different error types (AxiosError with potential Zod validation issues, or generic errors)
			toast.error(getApiErrorMessage(_err))
		},

		//  refetch the session to ensure we have the latest data from the server (in case of concurrent updates)
		// onSettled: () => {
		// 	queryClient.invalidateQueries({ queryKey: ['active-session'] })
		// },
	})
}
