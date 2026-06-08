import { useState } from 'react'
import { ExerciseCategory, type Exercise } from '../../types/exercise.types'

type ExercisePickerProps = {
	exercises: Exercise[]
	onSelect: (exerciseId: number) => void
}

export default function ExercisePicker({
	exercises,
	onSelect,
}: ExercisePickerProps) {
	const [activeCategory, setActiveCategory] = useState<
		'all' | ExerciseCategory
	>('all')

	const filteredExercises = exercises.filter(
		e => activeCategory === 'all' || e.category === activeCategory,
	)

	return (
		<div className='space-y-3'>
			<div className='flex gap-2 flex-wrap'>
				<button
					type='button'
					onClick={() => setActiveCategory('all')}
					className={`px-3 py-1 rounded ${
						activeCategory === 'all'
							? 'bg-blue-500 text-white'
							: 'bg-zinc-800 text-zinc-300'
					}`}
				>
					All
				</button>

				{Object.values(ExerciseCategory).map(category => (
					<button
						type='button'
						key={category}
						onClick={() => setActiveCategory(category)}
						className={`px-3 py-1 rounded ${
							activeCategory === category
								? 'bg-blue-500 text-white'
								: 'bg-zinc-800 text-zinc-200'
						}`}
					>
						{category}
					</button>
				))}
			</div>

			<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-60 overflow-y-auto'>
				{filteredExercises.map(exercise => (
					<button
						type='button'
						key={exercise.id}
						onClick={() => onSelect(exercise.id)}
						className='cursor-pointer p-4 border rounded hover:bg-gray-100'
					>
						{exercise.name}
					</button>
				))}
			</div>
		</div>
	)
}
