import Timer from './Timer'
type Props = {
	startedAt: string
}
export default function SessionHeader({ startedAt }: Props) {
	return (
		<div style={{ marginBottom: 32 }}>
			<h1>Workout in progress</h1>
			<Timer start={startedAt} />
		</div>
	)
}
