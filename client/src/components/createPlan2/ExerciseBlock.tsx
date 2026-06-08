import { useFieldArray, useFormContext } from 'react-hook-form'
import type { PlanFormValues } from '../../types/plan-form.types'
import SetRow from './SetRow'
type Props = {
	dayIndex: number
	exerciseIndex: number
	exerciseName: string
	removeExercise: (index: number) => void
}
export default function ExerciseBlock({
	dayIndex,
	exerciseIndex,
	exerciseName,
	removeExercise,
}: Props) {
	const { control, register } = useFormContext<PlanFormValues>()

	const {
		fields: setFields,
		append: addSet,
		remove: removeSet,
	} = useFieldArray({
		control,
		name: `days.${dayIndex}.exercises.${exerciseIndex}.sets`,
	})
	return (
		<div className='border border-zinc-700 rounded-lg p-3 space-y-3'>
			{/* hidden fields */}
			<input
				type='hidden'
				{...register(`days.${dayIndex}.exercises.${exerciseIndex}.exerciseId`)}
			/>

			{/* header */}
			<div className='flex justify-between items-center'>
				<span className='text-black font-medium'>{exerciseName}</span>

				<button
					type='button'
					onClick={() => removeExercise(exerciseIndex)}
					className='text-red-400 text-sm'
				>
					Del ex.
				</button>
			</div>
			{/* sets */}
			<div className='space-y-2'>
				{setFields.map((setField, setIndex) => (
					<SetRow
						key={setField.id}
						dayIndex={dayIndex}
						exerciseIndex={exerciseIndex}
						setIndex={setIndex}
						removeSet={removeSet}
					/>
				))}
				<button
					type='button'
					onClick={() =>
						addSet({
							reps: 10,
							weight: 0,
						})
					}
					className='text-blue-400 text-xs'
				>
					+ Add Set
				</button>
			</div>
		</div>
	)
}
