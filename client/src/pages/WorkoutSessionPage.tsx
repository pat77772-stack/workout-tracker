import { useQuery } from '@tanstack/react-query'
import { workoutSessionApi } from '../api/session.api'
import ExerciseBlock from '../components/workoutSession/ExerciseBlock'
import { FinishButton } from '../components/workoutSession/FinishButton'
import SessionHeader from '../components/workoutSession/SessionHeader'
import type { WorkoutSession } from '../types/session.types'

export default function WorkoutSessionPage() {
	const {
		data: session,
		isPending,
		isLoading,
		isError,
	} = useQuery<WorkoutSession>({
		queryKey: ['active-session'],
		queryFn: () => workoutSessionApi.getActiveSession(),
		staleTime: Infinity, //to avoid extra refetching
	})
	if (isLoading) return <div>Loading session...</div>
	if (isError) return <div>Error loading session.</div>
	if (!session) return <div>No active session</div>

	return (
		<>
			<div style={{ padding: 24 }}>
				<div>Hello</div>
				<SessionHeader startedAt={session.startedAt} />
				{session.exercises?.map(ex => (
					<ExerciseBlock key={ex.id} exercise={ex} />
				))}
			</div>
			<FinishButton sessionId={session.id} isPending={isPending} />
		</>
	)
}
