import { useCallback, useEffect, useRef } from 'react'

export function useDebouncedCallback<T extends (...args: never[]) => unknown>(
	callback: T,
	delay = 700,
) {
	// Сохраняем актуальный callback в ref, чтобы не перезапускать таймеры при его изменении
	const callbackRef = useRef(callback)

	useEffect(() => {
		callbackRef.current = callback
	}, [callback])

	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

	// Возвращаем стабильную функцию, которая управляет таймером
	return useCallback(
		(...args: Parameters<T>) => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current)
			}

			timeoutRef.current = setTimeout(() => {
				callbackRef.current(...args)
			}, delay)
		},
		[delay],
	)
}
