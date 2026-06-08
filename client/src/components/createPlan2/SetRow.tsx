import { useFormContext } from 'react-hook-form'
import type { PlanFormValues } from '../../types/plan-form.types'

type SetRowProps = {
	dayIndex: number
	exerciseIndex: number
	setIndex: number
	removeSet: (index: number) => void
}

export default function SetRow({
	dayIndex,
	exerciseIndex,
	setIndex,
	removeSet,
}: SetRowProps) {
	const { register } = useFormContext<PlanFormValues>()

	return (
		<div className='flex items-center gap-2'>
			<input
				type='number'
				placeholder='Reps'
				{...register(
					`days.${dayIndex}.exercises.${exerciseIndex}.sets.${setIndex}.reps`,
					{ valueAsNumber: true },
				)}
				className='w-16 p-1 rounded bg-zinc-800 text-white'
			/>

			<input
				type='number'
				placeholder='Weight'
				{...register(
					`days.${dayIndex}.exercises.${exerciseIndex}.sets.${setIndex}.weight`,
					{ valueAsNumber: true },
				)}
				className='w-20 p-1 rounded bg-zinc-800 text-white'
			/>

			<button
				type='button'
				onClick={() => removeSet(setIndex)}
				className='text-red-400 text-xs'
			>
				✕
			</button>
		</div>
	)
}
