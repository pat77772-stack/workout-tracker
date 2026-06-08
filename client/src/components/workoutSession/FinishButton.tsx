import { useQueryClient } from '@tanstack/react-query'
// import { useNavigate } from 'react-router-dom'
import { workoutSessionApi } from '../../api/session.api'

type Props = {
	sessionId: number
	isPending: boolean
}
export function FinishButton({ sessionId, isPending }: Props) {
	// const navigate = useNavigate()
	const queryClient = useQueryClient()
	const handleFinish = async () => {
		await workoutSessionApi.finishSession(sessionId)
		// !! tell React Query the cache is invalid
		await queryClient.invalidateQueries({ queryKey: ['active-session'] })
		// navigate('/')
	}

	return (
		<button
			onClick={handleFinish}
			disabled={isPending}
			className='bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700'
		>
			{isPending ? 'Finishing...' : 'Finish workout'}
		</button>
	)
}
