import { Toaster } from 'react-hot-toast'
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { useAuth } from './context/AuthContext2'
import Layout from './Layout'
import CreatePlanPage from './pages/CreatePlanPage'
import HomePage from './pages/HomePage'
import Login from './pages/Login'
import PlanDetailsPage from './pages/PlanDetailsPage'
import PlansPage from './pages/PlansPage'
import Register from './pages/Register'
import WorkoutSessionPage from './pages/WorkoutSessionPage'
import { ActiveSessionGate } from './routes/ActiveSessionGate'
import ProtectRouter from './routes/ProtectedRoute'

function App() {
	const { user, isLoading } = useAuth()

	if (isLoading) {
		return (
			<div className='flex h-screen items-center justify-center bg-gray-50'>
				<div className='text-gray-500 animate-pulse'>
					Loading application...
				</div>
			</div>
		)
	}

	return (
		<>
			<Toaster position='top-right' />
			<Routes>
				<Route path='/login' element={user ? <Navigate to='/' /> : <Login />} />
				<Route
					path='/register'
					element={user ? <Navigate to='/' /> : <Register />}
				/>
				<Route
					element={
						<ProtectRouter>
							<ActiveSessionGate>
								<Layout />
							</ActiveSessionGate>
						</ProtectRouter>
					}
				>
					{/* these routes are protected, they appear in Layout trough <Outlet/>  */}
					<Route path='' element={<HomePage />} />
					<Route path='plans' element={<PlansPage />} />
					<Route path='plans/create' element={<CreatePlanPage />} />
					<Route path='plans/:id' element={<PlanDetailsPage />} />
					<Route path='/session' element={<WorkoutSessionPage />} />
				</Route>
			</Routes>
		</>
	)
}
export default App

// Public zone
//    ├── /login
//    └── /register

// Private zone (ProtectRouter)
//    └── Layout
//          ├── /
//          ├── /plans
//          ├── /plans/create
//          └── /plans/:id
