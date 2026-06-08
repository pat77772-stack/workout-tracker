import { useEffect, useState } from 'react'
import { getExercises } from '../api/exercise.api'
import PlanForm from '../components/createPlan2/PlanForm2'
import type { Exercise } from '../types/exercise.types'

export default function CreatePlanPage() {
	const [exercises, setExercises] = useState<Exercise[]>([])
	useEffect(() => {
		const fetchExercises = async () => {
			try {
				const exerciseData = await getExercises()
				setExercises(exerciseData)
			} catch (error) {
				console.error('Error fetching exercises:', error)
			}
		}
		fetchExercises()
	}, [])

	return (
		<div className='max-w-4xl mx-auto p-6'>
			<h1 className='text-2xl font-bold mb-6 text-white'>
				Create Workout Plan
			</h1>
			{/* <CreatePlanWithDays /> */}
			<PlanForm exercises={exercises} />
		</div>
	)
}
