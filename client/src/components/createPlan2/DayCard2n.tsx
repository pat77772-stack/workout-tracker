import { useState } from 'react'
import { useFieldArray, useFormContext, useWatch } from 'react-hook-form'
import type { Exercise } from '../../types/exercise.types'
import type { PlanFormValues } from '../../types/plan-form.types'
import ExerciseBlock from './ExerciseBlock'
import ExercisePicker from './ExercisePicker'

type DayCardProps = {
	dayIndex: number
	exercises: Exercise[]
	removeDay: (index: number) => void
}
export function DayCard({ dayIndex, exercises, removeDay }: DayCardProps) {
	const { control } = useFormContext<PlanFormValues>()

	const {
		fields: exerciseFields,
		append: addExercise,
		remove: removeExercise,
	} = useFieldArray({
		control,
		name: `days.${dayIndex}.exercises`,
	})
	const [isPickerOpen, setIsPickerOpen] = useState(false)

	//  подписка на все упражнения дня
	//  useWatch  чтобы всегда иметь актуальные данные exercise при добавлении/удалении упражнений through useFieldArray, так как fields не обновляется мгновенно после изменений и может отставать от реального состояния формы. !!!useWatch гарантирует, что мы всегда работаем с последними данными из формы, особенно при динамических полях, таких как наш массив упражнений.
	const dayExercises = useWatch({
		control,
		name: `days.${dayIndex}.exercises`,
	})
	const existingIds = dayExercises?.map(e => e.exerciseId)
	// + добавить упражнение в день, Set default values for new exercise
	const handleAddExercise = (exerciseId: number) => {
		if (existingIds?.includes(exerciseId)) return
		addExercise({
			exerciseId,
			sets: [{ reps: 10, weight: 0 }],
		})
		setIsPickerOpen(false)
	}

	return (
		<div className='border border-zinc-800 rounded-xl p-4 space-y-4'>
			{/* HEADER */}
			<div className='flex justify-between items-center'>
				<h3 className='text-lg font-medium text-white'>Day {dayIndex + 1}</h3>
				<button
					type='button'
					onClick={() => removeDay(dayIndex)}
					className='text-red-500 hover:text-red-700'
				>
					Delete Day
				</button>
			</div>
			{/*  SELECTED EXERCISES (CHIPS) */}
			<div className='flex flex-wrap gap-2'>
				{exerciseFields?.map((field, exerciseIndex) => {
					//  dayExercises get from useWatch
					const exerciseId =
						dayExercises?.[exerciseIndex]?.exerciseId ?? field.exerciseId // fallback to field value if useWatch is not ready

					const exerciseData = exercises.find(e => e.id === exerciseId) // find exercise details by id

					if (!exerciseData) return null

					return (
						<ExerciseBlock
							key={field.id}
							dayIndex={dayIndex}
							exerciseIndex={exerciseIndex}
							exerciseName={exerciseData.name}
							removeExercise={removeExercise}
						/>
					)
				})}
				{/*  PICKER */}
				{isPickerOpen && (
					<div className='mt-4'>
						<ExercisePicker
							exercises={exercises}
							onSelect={handleAddExercise}
						/>
						{/* CLOSE BUTTON */}
						<button
							type='button'
							onClick={() => setIsPickerOpen(false)}
							className='mt-3 text-sm text-blue-400'
						>
							Close
						</button>
					</div>
				)}
			</div>
			{/* + ADD BUTTON */}
			<button
				type='button'
				onClick={() => setIsPickerOpen(prev => !prev)}
				className='flex justify-end'
			>
				Add Exercise
			</button>
		</div>
	)
}
