import { useEffect, useState } from 'react'

type Props = {
	start: string
}
export default function Timer({ start }: Props) {
	const [seconds, setSeconds] = useState(0)
	// const [running, setRunning] = useState(true)

	useEffect(() => {
		// if (!running) return
		const startTime = new Date(start).getTime()
		const interval = setInterval(() => {
			const now = Date.now()
			const diff = Math.floor((now - startTime) / 1000)
			setSeconds(diff)
		}, 1000)
		return () => clearInterval(interval)
	}, [start])

	const minutes = Math.floor(seconds / 60)
	const remainingSeconds = seconds % 60

	return (
		<div>
			<div>
				{minutes}:{remainingSeconds.toString().padStart(2, '0')}
			</div>
			{/* <button onClick={() => setRunning(false)}>Finish workout</button> */}
		</div>
	)
}
