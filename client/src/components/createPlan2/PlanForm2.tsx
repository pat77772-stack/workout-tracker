import { FormProvider, useFieldArray, useForm } from 'react-hook-form'
import type { Exercise } from '../../types/exercise.types'
import type { PlanFormValues } from '../../types/plan-form.types'

import { toast } from 'react-hot-toast'
import { createPlan } from '../../api/plan.api'
import { getApiErrorMessage } from '../../utils/getErrorMessageFromApi'
import { DayCard } from './DayCard2n'

type PlanFormProps = {
	exercises: Exercise[]
}
export default function PlanForm({ exercises }: PlanFormProps) {
	const methods = useForm<PlanFormValues>({
		defaultValues: {
			name: '',
			days: [],
		},
	})
	const {
		control,
		register,
		handleSubmit,
		// watch,
		formState: { isSubmitting },
	} = methods
	const {
		fields: dayFields,
		append: addDay,
		remove: removeDay,
	} = useFieldArray({
		control,
		name: 'days',
	})
	// const formValues = watch()  // watch all form values for debugging

	const onSubmit = async (data: PlanFormValues) => {
		// console.log(JSON.stringify(data, null, 2))
		try {
			await createPlan(data)
			// console.log('Plan created:', newPlan)
			toast.success('Plan created!')
			// TODO: redirect to plan details page or reset form
			methods.reset() // reset form after successful creation
		} catch (error: unknown) {
			toast.error(getApiErrorMessage(error))
			console.error(
				'Failed to create plan:',
				error instanceof Error ? error.message : 'Unknown error',
			)
		}
	}
	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
				{/* PLAN NAME */}
				<div>
					<label className='block mb-1'>Plan Name</label>
					<input
						{...register('name', { required: 'Plan name is required' })}
						className='border rounded p-2 w-full'
						placeholder='e.g. My Workout Plan'
					/>
				</div>
				{/* DAYS */}
				{dayFields.map((day, indexDay) => (
					<DayCard
						key={day.id}
						dayIndex={indexDay}
						exercises={exercises}
						removeDay={removeDay}
					/>
				))}
				<button
					type='button'
					onClick={() =>
						addDay({
							exercises: [],
						})
					}
					className='text-blue-400 text-sm'
				>
					+ Add Day
				</button>
				{/* SUBMIT */}
				<div>
					<button
						type='submit'
						disabled={isSubmitting}
						className='bg-blue-500 text-white px-4 py-2 rounded'
					>
						{isSubmitting ? 'Creating...' : 'Create Plan'}
					</button>
				</div>

				{/* DEBUG */}
				{/* <pre className='bg-gray-800 text-gray-200 p-4 rounded mt-4 text-sm'>
					{JSON.stringify(formValues, null, 2)}
				</pre> */}
			</form>
		</FormProvider>
	)
}
