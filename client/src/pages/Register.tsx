import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext2'
import type { RegisterDto } from '../types/user'

export default function Register() {
	const [form, setForm] = useState<RegisterDto>({
		email: '',
		password: '',
		name: '',
	})
	const { register } = useAuth()
	// there is we use just useState for form handling
	const [loading, setLoading] = useState(false)
	// const [message, setMessage] = useState('')
	const [error, setError] = useState<string | null>(null)
	const [success, setSuccess] = useState(false)
	const navigate = useNavigate()

	function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
		const { name, value } = e.target
		setForm(prev => ({
			...prev,
			[name]: value,
		}))
	}
	async function handleSubmit(
		e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>,
	) {
		e.preventDefault()
		setError(null)
		setLoading(true)
		try {
			await register(form)
			setSuccess(true)

			setForm({ email: '', password: '', name: '' })
			alert('User created successfully! You can now log in.')
			navigate('/login')
		} catch (err: unknown) {
			setError(err instanceof Error ? err.message : 'An unknown error occurred')
		} finally {
			setLoading(false)
		}
	}
	return (
		<div className='min-h-[70vh] flex items-center justify-center'>
			<div className='w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-xl'>
				<h2 className='text-2xl font-bold text-white mb-6 text-center'>
					Create account
				</h2>

				<form onSubmit={handleSubmit} className='space-y-4'>
					{/* EMAIL */}
					<input
						name='email'
						type='email'
						autoComplete='email'
						placeholder='Email'
						value={form.email}
						onChange={handleChange}
						className='w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>

					{/* PASSWORD */}
					<input
						name='password'
						type='password'
						autoComplete='new-password'
						placeholder='Password'
						value={form.password}
						onChange={handleChange}
						className='w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>

					{/* NAME */}
					<input
						name='name'
						autoComplete='name'
						placeholder='Your name'
						value={form.name}
						onChange={handleChange}
						className='w-full px-4 py-3 rounded-lg bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
					/>

					{/* BUTTON submit */}
					<button
						type='submit'
						disabled={loading}
						className='w-full bg-blue-600 hover:bg-blue-700 transition-colors py-3 rounded-lg font-medium text-white disabled:opacity-60'
					>
						{loading ? 'Creating account...' : 'Register'}
					</button>
				</form>

				{/* FEEDBACK */}
				{error && (
					<p className='text-red-500 mt-4 text-sm text-center'>{error}</p>
				)}
				{success && (
					<p className='text-green-500 mt-4 text-sm text-center'>
						User created !
					</p>
				)}
			</div>
		</div>
	)
}
