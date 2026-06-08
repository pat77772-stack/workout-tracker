import { useEffect, useState } from 'react'
import { deletePlan, getUserPlans } from '../api/plan.api'
import PlanItem from '../components/plans/PlanItem'
import type { PlanListItem } from '../types/plans.types'

const LIMIT = 5

export default function PlansPage() {
	const [plans, setPlans] = useState<PlanListItem[]>([])
	const [offset, setOffset] = useState(0)
	const [loading, setLoading] = useState(false)
	const [hasMore, setHasMore] = useState(true)

	useEffect(() => {
		loadPlans(0)
	}, [])
	const loadPlans = async (currentOffset: number) => {
		try {
			setLoading(true)
			const data = await getUserPlans(LIMIT, currentOffset)
			// use prev state to make sure we have actual plans
			// use new Set to avoid duplicates when we load more plans , backend can return duplicates
			// use filter to get only new plans that are not in the current state
			setPlans(prev => {
				const ids = new Set(prev.map(p => p.id))
				const filtered = data.filter(p => !ids.has(p.id))
				return [...prev, ...filtered]
			})
			setOffset(currentOffset + LIMIT)
			if (data.length < LIMIT) {
				setHasMore(false)
			}
		} finally {
			setLoading(false)
		}
	}
	const handleDelete = async (id: number) => {
		await deletePlan(id)
		// use prev state to have actual plans list
		setPlans(prev => prev.filter(plan => plan.id !== id))
	}

	return (
		<div className='max-w-3xl mx-auto px-4 py-8'>
			{/* Header */}
			<div className='flex items-center justify-between mb-6'>
				<h1 className='text-3xl font-bold'>Your Plans</h1>
			</div>
			{/* Empty state */}
			{plans.length === 0 && (
				<div className='text-center text-gray-500 mt-10'>
					You don’t have any plans yet.
				</div>
			)}
			{plans.map(plan => (
				<PlanItem key={plan.id} plan={plan} onDelete={handleDelete} />
			))}
			{hasMore && (
				<button
					onClick={() => loadPlans(offset)}
					disabled={loading}
					className='mt-4 w-full border rounded-lg py-2 hover:bg-gray-100'
				>
					{loading ? 'Loading...' : 'Show more'}
				</button>
			)}
		</div>
	)
}
