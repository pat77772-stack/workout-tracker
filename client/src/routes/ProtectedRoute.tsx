import type { JSX } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext2'

export default function ProtectRouter({ children }: { children: JSX.Element }) {
	const { user, isLoading } = useAuth()
	if (isLoading) return <div>Loading...</div>
	if (!user) return <Navigate to='/login' replace />

	return <>{children}</>
}
