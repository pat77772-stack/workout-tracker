import { Link, Outlet } from 'react-router-dom'
import { workoutSessionApi } from './api/session.api'
import { useAuth } from './context/AuthContext2'

export default function Layout() {
	const { user, logout } = useAuth()

	const handleSignOut = async () => {
		try {
			const active = await workoutSessionApi.getActiveSession()

			if (active) {
				await workoutSessionApi.finishSession(active.id)
			}
		} catch (e) {
			console.error('Failed to auto-finish session on logout', e)
		} finally {
			// queryClient.clear()  we do this in the AuthContext logout
			await logout()
		}
	}

	return (
		<>
			<nav className='flex items-center justify-between px-6 py-4 bg-zinc-900 border-b border-zinc-800 text-zinc-100'>
				<div className='flex gap-6'>
					<Link to='/' className='hover:text-blue-400'>
						🏋️ Home
					</Link>
					<Link to='/plans' className='hover:text-blue-400'>
						📚 Plans
					</Link>
					<Link to='/plans/create' className='hover:text-blue-400'>
						➕ Create Plan
					</Link>
					<Link to='/session' className='hover:text-blue-400'>
						⏱️ Workout Session
					</Link>
				</div>
				<div className='flex items-center gap-4'>
					<span className='text-zinc-400 text-sm'>
						Hi, <b className='text-zinc-100'>{user?.name}</b>
					</span>
					<button
						onClick={handleSignOut}
						className='text-sm bg-zinc-800 hover:bg-red-900/40 hover:text-red-400 px-3 py-1.5 rounded-md border border-zinc-700'
					>
						Sign out
					</button>
				</div>
			</nav>
			<div className='max-w-7xl mx-auto p-6'>
				<Outlet />
			</div>
		</>
	)
}
