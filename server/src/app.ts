import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import { errorMiddleware } from './middleware/error.middleware.ts'
import exerciseRoutes from './modules/exercise/exercise.routes.ts'
import trainingPlanRoutes from './modules/training/trainingplan.routes.ts'
import userRoutes from './modules/user/user.routes.ts'
import sessionRoutes from './modules/session/session.routes.ts'
const app = express()
app.use(
	cors({
		origin: 'http://localhost:5173',
	}),
)
app.use(express.json())
// !! before routs
app.use(cookieParser())

app.use('/users', userRoutes)
app.use('/', exerciseRoutes)
app.use('/plans', trainingPlanRoutes)
app.use('/sessions', sessionRoutes)

app.use(errorMiddleware) // !! after routes, to catch errors from routes

export default app
