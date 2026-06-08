import { useState } from 'react'
import { useDebouncedCallback } from '../../hooks/useDebouncedSave' //  хук для дебаунса'
import { useUpdateSet } from '../../hooks/useUpdateSet2'
import type { WorkoutSet } from '../../types/session.types'

export function SetRow({ set }: { set: WorkoutSet }) {
	const updateSet = useUpdateSet()
	// ВАЖНО: при Optimistic Update мы убираем блокировку pointer-events-none,
	// чтобы пользователь мог вводить данные без микро-фризов интерфейса!
	const disabled = updateSet.isPending

	const initialReps = set.actualReps ?? null
	const initialWeight = set.actualWeight ?? null

	const [reps, setReps] = useState<number | null>(initialReps)
	const [weight, setWeight] = useState<number | null>(initialWeight)

	// 1. Создаем дебаунс-функцию обёртка для отправки на сервер
	const debouncedSave = useDebouncedCallback(
		(currentData: { r: number; w: number | null }) => {
			// Проверяем, изменилось ли что-то по сравнению с начальными данными из пропсов
			if (currentData.r === initialReps && currentData.w === initialWeight) {
				return
			}

			updateSet.mutate({
				setId: set.id,
				payload: {
					actualReps: currentData.r,
					actualWeight: currentData.w,
					isDone: true, // автоматически помечаем выполненным при вводе
				},
			})
		},
		1200,
	) // 1200мс зазор для ввода двухзначных чисел веса

	// 2. Обработчики изменений для инпутов
	const handleRepsChange = (val: number) => {
		setReps(val)
		debouncedSave({ r: val, w: weight }) // отправляем "свежие" репсы и текущий вес
	}

	const handleWeightChange = (val: number | null) => {
		setWeight(val)
		debouncedSave({ r: reps ?? 0, w: val }) // отправляем текущие репсы и "свежий" вес
	}

	return (
		<div className='flex items-center gap-4 border p-3 rounded-lg bg-gray-50'>
			<div className='text-sm text-gray-500 w-40'>
				Plan: {set.plannedReps} × {set.plannedWeight}kg
			</div>

			<input
				type='number'
				value={reps ?? ''}
				onChange={e =>
					handleRepsChange(
						Number(e.target.value ? Number(e.target.value) : null),
					)
				}
				className='w-20 p-1 border rounded'
				placeholder='0'
			/>

			<input
				type='number'
				value={weight ?? ''}
				onChange={e =>
					handleWeightChange(e.target.value ? Number(e.target.value) : null)
				}
				className='w-20 p-1 border rounded'
				placeholder={set.plannedWeight ? String(set.plannedWeight) : '0'}
			/>

			{/* Опциональный визуальный индикатор сохранения в фоне */}
			{disabled && (
				<span className='text-xs text-blue-500 animate-pulse'>Saving...</span>
			)}
		</div>
	)
}
