![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Express](https://img.shields.io/badge/Express-5-black)
![Prisma](https://img.shields.io/badge/Prisma-ORM-green)
![MySQL](https://img.shields.io/badge/MySQL-Database-orange)

# 🏋️ Workout Tracker

A full-stack workout planning and tracking application built with **React, TypeScript, Express, Prisma, Tailwind CSS, and MySQL**.
This project was created as a learning project to gain hands-on experience with modern full-stack development, including authentication, database design, React architecture, server-state management, and **REST API** development.

## Status

✅ Core functionality completed

This project is considered feature-complete for its learning goals and is actively maintained for improvements and bug fixes.

## Features

### Authentication

- User registration
- User login
- Cookie-based authentication
- Session restoration on page refresh
- Protected routes
- Automatic logout on unauthorized requests

### Workout Plans

- Create custom training plans
- Organize plans into training days
- Add exercises to each day
- Configure sets, reps, and weights
- View plan details

### Workout Sessions

- Start a workout from a training day
- Automatically generate workout exercises and sets
- Track actual reps and weights
- Debounced set updates
- Live workout timer
- Finish active workout sessions
- Prevent multiple active sessions

### User Experience

- Optimistic updates with React Query
- Toast notifications
- Global API error handling
- Route guards
- Form validation
- Loading and error states

## Tech Stack

### Frontend

- React
- TypeScript
- React Router
- React Hook Form
  - useForm
  - FormProvider
  - useFormContext
  - useFieldArray
  - useWatch
- TanStack Query
  - useQuery
  - useMutation
  - useQueryClient
  - QueryClientProvider
  - React Query Devtools
- Axios
- Tailwind CSS
- React Hot Toast

### Backend

- Node.js
- Express
- TypeScript
- Prisma ORM
- MySQL
- Zod Validation

## Architecture

### Frontend

```txt
src/
├── api/
├── components/
├── contexts/
├── hooks/
├── pages/
├── providers/
├── routes/
├── types/
├── utils/
└── Layout.tsx
```

### Backend

```txt
src/
├── lib/
├── middleware/
├── modules/
│ ├── exercise/
│ ├── session/
│ ├── training/
│ └── user/
├── utils/
├── app.ts
└── server.ts
```

## Database Design

The application separates workout templates from workout history.

### Training Templates

```txt
    TrainingPlan
      └── TrainingDay
            └── TrainingExercise
                  └── TrainingSet
```

### Workout Sessions

```txt
    WorkoutSession
      └── WorkoutExercise
            └── WorkoutSet
```

### When a workout starts:

1. A new **WorkoutSession** is created.
2. Exercises are copied from the training template.
3. Sets are copied into workout sets.
4. The user records actual performance without modifying the original plan.

```txt
TrainingPlan
↓ copied into
WorkoutSession
```

The application separates workout templates from workout history by copying planned exercises into dedicated workout sessions. This preserves historical workout data while allowing plans to evolve independently.

## Notable Implementation Details

### Dynamic Nested Forms

The plan builder uses React Hook Form with:

- FormProvider
- useFormContext
- useFieldArray
- useWatch

This allows creation of deeply nested forms while keeping form state centralized.

### Server State Management

TanStack Query is used for:

- Session loading
- Cache management
- Mutations
- Optimistic updates
- Query invalidation
- Debounced Updates

### Debounced Updates

Workout set updates use a custom hook:

`useDebouncedCallback()`

Benefits:

- Fewer API requests
- Better user experience
- Reusable architecture

### Error Handling

The application includes:

- Backend validation using Zod
- Centralized API error extraction
- Toast notifications
- Global unauthorized request handling

## API Endpoints

### Authentication

```http
POST /auth/register
POST /auth/login
POST /auth/logout
GET /users/me
```

### Plans

```http
POST /plans
GET /plans
GET /plans/:id
```

### Sessions

```http
POST /sessions/from-day/:dayId
GET /sessions/active
PATCH /sessions/sets/:setId
POST /sessions/:id/finish
```

## What I Practiced

During development I practiced:

- Full-stack TypeScript
- REST API design
- Authentication with cookies
- Prisma ORM
- MySQL database modeling
- React Query
- React Hook Form
- Custom React hooks
- Optimistic updates
- Debouncing
- Route guards
- Error handling patterns
- Feature-based backend architecture

## Running the Project

### Backend:

```bash
 npm install
 npx prisma migrate dev
 npx prisma generate
 npm run dev
```

### Create .env:

```env
DATABASE_URL=
JWT_SECRET=
PORT=5000
```

### Frontend:

```bash
 yarn install
 yarn dev
```

## Screenshots

### Home Page

![Home Page](./screenshots/home.png)

### Create Plan

![Create Plan](./screenshots/create-plan.png)

### Workout Session

![Create Plan](./screenshots/session.png)

### Plan Details

![Create Plan](./screenshots/plan-details.png)

### Exercises Picker

![Create Plan](./screenshots/exercise-picker.png)

## Future Improvements

- Workout history
- Progress statistics
- Personal records tracking
- Charts and analytics
- Mobile responsiveness
- Exercise search
- Unit and integration tests

## Author

Created by Yuri as a personal learning project focused on modern full-stack TypeScript development.
