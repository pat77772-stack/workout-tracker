// pages/PlanDetailsPage.tsx
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getPlanById } from '../api/plan.api'
import { workoutSessionApi } from '../api/session.api'
import type { PlanFull } from '../types/plans.types'

export default function PlanDetailsPage() {
	const { id } = useParams()
	const [plan, setPlan] = useState<PlanFull | null>(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		if (!id) return
		getPlanById(Number(id))
			.then(setPlan)
			.finally(() => setLoading(false))
	}, [id])

	// Start workout session and navigate to session page
	const queryClient = useQueryClient()
	const navigate = useNavigate()
	const handleStart = async (dayId: number) => {
		await workoutSessionApi.startSession(dayId)
		// !! tell React Query the cache is invalid
		await queryClient.invalidateQueries({ queryKey: ['active-session'] })
		navigate('/session')
	}

	if (loading) return <p className='p-6'>Loading plan...</p>
	if (!plan) return <p className='p-6'>Plan not found</p>

	return (
		<div className='p-6 max-w-4xl mx-auto'>
			<h1 className='text-3xl font-bold mb-8'>{plan.name}</h1>

			{plan.days.map(day => (
				<div
					key={day.id}
					className='mb-8  border rounded-xl p-5 shadow-sm bg-white'
				>
					<h2 className='text-xl font-semibold mb-4'>Day {day.dayOrder}</h2>
					<button
						onClick={() => handleStart(day.id)}
						className='mb-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700'
					>
						Start workout
					</button>
					{day.exercises.map(ex => (
						<div key={ex.id} className='mb-6'>
							{/* Exercise name from backend */}
							<h3 className='text-lg font-semibold text-blue-700'>
								{ex.exercise.name}
							</h3>

							<p className='text-sm text-gray-500 mb-2'>
								{ex.exercise.category}
							</p>

							{/* Sets */}
							<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2'>
								{ex.sets.map(set => (
									<div
										key={set.id}
										className='border rounded-lg p-2 text-center text-sm bg-gray-50'
									>
										<div>Set {set.setOrder}</div>
										<div className='font-medium'>
											{set.reps} reps × {set.weight} kg
										</div>
									</div>
								))}
							</div>
						</div>
					))}
				</div>
			))}
		</div>
	)
}
