// pages/TrainPage.tsx
import { Link } from 'react-router-dom'

export default function HomePage() {
	return (
		<div className='max-w-4xl mx-auto py-12 px-6'>
			<div className='text-center mb-12'>
				<h1 className='text-5xl font-bold mb-4'>🏋️ Workout Tracker</h1>

				<p className='text-zinc-400 text-lg'>
					Build training plans, run workout sessions, and track your progress.
				</p>
			</div>

			<div className='grid md:grid-cols-3 gap-6 mb-12'>
				<div className='bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6'>
					<h2 className='text-xl font-semibold mb-3 text-zinc-100'>
						1. Create a Plan
					</h2>

					<p className='text-zinc-300 text-sm'>
						Create your own workout program with exercises, sets, and weights.
					</p>
				</div>

				<div className='bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6'>
					<h2 className='text-xl font-semibold mb-3 text-zinc-100'>
						2. Start a Session
					</h2>

					<p className='text-zinc-300 text-sm'>
						Run workouts in real time and record completed sets.
					</p>
				</div>

				<div className='bg-zinc-800/60 border border-zinc-700 rounded-2xl p-6'>
					<h2 className='text-xl font-semibold mb-3 text-zinc-100'>
						3. Track Progress
					</h2>

					<p className='text-zinc-300 text-sm'>
						Monitor reps, weights, and completed workout sessions.
					</p>
				</div>
			</div>

			<div className='flex flex-wrap gap-4 justify-center'>
				<Link
					to='/plans'
					className='bg-blue-600/90 hover:bg-blue-500/90 px-5 py-3 rounded-xl font-medium'
				>
					📚 View Plans
				</Link>

				<Link
					to='/plans/create'
					className='bg-zinc-900/60 hover:bg-zinc-700/60 px-5 py-3 rounded-xl font-medium'
				>
					➕ Create Plan
				</Link>
			</div>
		</div>
	)
}
