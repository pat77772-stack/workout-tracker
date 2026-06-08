import type { WorkoutExercise } from '../../types/session.types'
import { SetRow } from './SetRowSession3'

type ExerciseBlockProps = {
	exercise: WorkoutExercise
}
export default function ExerciseBlock({ exercise }: ExerciseBlockProps) {
	return (
		<div className='border rounded-xl p-4 shadow-sm bg-white'>
			<h2 className='text-xl font-semibold mb-4 text-blue-700'>
				{exercise.exerciseName}
			</h2>
			<div className='space-y-3'>
				{exercise.sets.map(set => (
					<SetRow key={set.id} set={set} />
				))}
			</div>
		</div>
	)
}
