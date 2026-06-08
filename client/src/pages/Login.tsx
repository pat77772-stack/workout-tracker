/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext2'
import type { LoginDto } from '../types/user'

export default function Login() {
	const { login } = useAuth()
	const [error, setError] = useState('')
	const navigate = useNavigate()

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<LoginDto>()

	const onSubmit = async (data: LoginDto) => {
		try {
			setError('')
			await login(data)
			navigate('/')
		} catch (err: any) {
			setError(err.message || 'Ошибка входа')
		}
	}
	return (
		<div className='min-h-[70vh] flex items-center justify-center'>
			<div className='w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-xl'>
				<h2 className='text-2xl font-bold text-white mb-6 text-center'>
					Login to your account
				</h2>

				<form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
					{/* EMAIL */}
					<div className='space-y-2'>
						<input
							type='email'
							autoComplete='email'
							placeholder='Email'
							{...register('email', { required: 'Email is required' })}
							className='w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
						/>
						{errors.email && (
							<p className='text-sm text-red-500'>{errors.email.message}</p>
						)}
					</div>

					{/* PASSWORD */}
					<div className='space-y-2'>
						<input
							type='password'
							autoComplete='current-password'
							placeholder='Password'
							{...register('password', {
								required: 'Password is required',
								minLength: {
									value: 4,
									message: 'Minimum 5 characters',
								},
							})}
							className='w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
						/>

						{errors.password && (
							<p className='text-sm text-red-500'>{errors.password.message}</p>
						)}

						{error && <p className='text-sm text-orange-400'>{error}</p>}
					</div>

					{/* BUTTON */}
					<button
						type='submit'
						disabled={isSubmitting}
						className='w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors text-white font-medium disabled:opacity-50'
					>
						{isSubmitting ? 'Loading...' : 'Login'}
					</button>
					<p className='text-center text-sm text-zinc-500 mt-4'>
						Don’t have an account?{' '}
						<Link to='/register' className='text-blue-400 hover:underline'>
							Register
						</Link>
					</p>
				</form>
			</div>
		</div>
	)
}
