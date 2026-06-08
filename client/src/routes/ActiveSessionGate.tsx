import { useQuery } from '@tanstack/react-query'
import { Navigate, useLocation } from 'react-router-dom'
import { workoutSessionApi } from '../api/session.api'
import { useAuth } from '../context/AuthContext2'

export function ActiveSessionGate({ children }: { children: React.ReactNode }) {
	const { user } = useAuth() // 1. Grab the current user state
	const { data: session, isLoading } = useQuery({
		queryKey: ['active-session'],
		queryFn: workoutSessionApi.getActiveSession,
		staleTime: Infinity,
		// This completely stops background fetches during logout.
		enabled: !!user, // only fetch if user is logged in
	})

	const location = useLocation()

	if (isLoading) return null

	if (session && location.pathname !== '/session') {
		return <Navigate to='/session' replace />
	}

	return <>{children}</>
}
