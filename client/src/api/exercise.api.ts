import type { Exercise } from '../types/exercise.types'
import apiClient from './api.client'

export async function getExercises(): Promise<Exercise[]> {
	const { data } = await apiClient.get('/exercises')
	// console.log('Fetched exercises:', data)
	return data
}

// export async function getExercises(): Promise<Exercise[]> {
// 	const response = await fetch('/api/exercises', {
// 		method: 'GET',
// 		headers: {
// 			'Content-Type': 'application/json',
// 		},
// 		credentials: 'include', // для отправки cookie
// 	})
// 	if (!response.ok) {
// 		const errorData = await response.json()
// 		throw new Error(errorData.message || 'Failed to fetch exercises')
// 	}
// 	const data = await response.json()
// 	console.log('Fetched exercises:', data)
// 	return data
// }
