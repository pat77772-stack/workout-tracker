import { Link } from 'react-router-dom'
import type { PlanListItem } from '../../types/plans.types'

interface PlanItemProps {
	plan: PlanListItem
	onDelete: (id: number) => void
}
export default function PlanItem({ plan, onDelete }: PlanItemProps) {
	return (
		<div
			className='grid
 	     grid-cols-1
       sm:grid-cols-2
       lg:grid-cols-[1fr_180px_140px]
       items-center
       p-4 mb-3 border rounded-lg shadow-sm bg-white'
		>
			<div className='text-left'>
				<Link
					to={`/plans/${plan.id}`}
					className='text-lg font-semibold text-blue-600  pl-5 hover:underline'
				>
					{plan.name}
				</Link>
			</div>
			<span className='text-gray-600 text-left pl-5'>
				{plan.daysCount} days
			</span>

			<div className='flex gap-3  pl-5'>
				<Link
					to={`/plans/${plan.id}`}
					className='text-sm text-green-600 hover:underline'
				>
					Edit
				</Link>
				<button
					onClick={() => onDelete(plan.id)}
					className='text-sm text-red-600 pr-5 hover:underline'
				>
					Delete
				</button>
			</div>
		</div>
	)
}
