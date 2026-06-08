import type { PlanFormValues } from '../types/plan-form.types'
import type { Plan, PlanFull, PlanListItem } from '../types/plans.types'
import apiClient from './api.client'

export async function createPlan(data: PlanFormValues): Promise<Plan> {
	const response = await apiClient.post<Plan>('/plans', data)
	return response.data
}
// make pagination here with limit and offset
export async function getUserPlans(
	limit: number,
	offset: number,
): Promise<PlanListItem[]> {
	const response = await apiClient.get<PlanListItem[]>('/plans', {
		params: { limit, offset },
	})
	return response.data
}

export async function getPlanById(id: number): Promise<PlanFull> {
	const response = await apiClient.get<PlanFull>(`/plans/${id}`)
	return response.data
}

export async function deletePlan(id: number): Promise<void> {
	await apiClient.delete(`/plans/${id}`)
}
