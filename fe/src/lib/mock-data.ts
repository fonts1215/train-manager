import { Athlete, Exercise, Workout, WorkoutLog, Profile } from '../types';

export const mockAthletes: Athlete[] = [
  {
    id: 'athlete-1',
    name: 'Marco Rossi',
    email: 'marco.rossi@example.com',
    joinedDate: '2024-01-15',
  },
  {
    id: 'athlete-2',
    name: 'Laura Bianchi',
    email: 'laura.bianchi@example.com',
    joinedDate: '2024-02-20',
  },
  {
    id: 'athlete-3',
    name: 'Giovanni Verdi',
    email: 'giovanni.verdi@example.com',
    joinedDate: '2024-03-10',
  },
];

export const mockExercises: Exercise[] = [
  {
    id: 'ex-1',
    name: 'Panca Piana',
    category: 'Petto',
    description: 'Esercizio per il petto con bilanciere',
    hasWeight: true,
  },
  {
    id: 'ex-2',
    name: 'Squat',
    category: 'Gambe',
    description: 'Squat con bilanciere',
    hasWeight: true,
  },
  {
    id: 'ex-3',
    name: 'Plank',
    category: 'Core',
    description: 'Plank isometrico',
    hasWeight: false,
  },
  {
    id: 'ex-4',
    name: 'Trazioni',
    category: 'Dorso',
    description: 'Trazioni alla sbarra',
    hasWeight: false,
  },
  {
    id: 'ex-5',
    name: 'Stacco',
    category: 'Gambe',
    description: 'Stacco da terra con bilanciere',
    hasWeight: true,
  },
  {
    id: 'ex-6',
    name: 'Military Press',
    category: 'Spalle',
    description: 'Press con bilanciere per le spalle',
    hasWeight: true,
  },
];

export const mockWorkouts: Workout[] = [
  {
    id: 'workout-1',
    name: 'Upper Body - Marco',
    type: 'individual',
    athleteIds: ['athlete-1'],
    date: new Date().toISOString().split('T')[0],
    createdBy: 'coach-1',
    exercises: [
      { id: 'we-1', exerciseId: 'ex-1', sets: 4, reps: '8-10' },
      { id: 'we-2', exerciseId: 'ex-4', sets: 3, reps: '12' },
      { id: 'we-3', exerciseId: 'ex-6', sets: 3, reps: '10' },
    ],
  },
  {
    id: 'workout-2',
    name: 'Gruppo - Gambe Avanzato',
    type: 'group',
    athleteIds: ['athlete-2', 'athlete-3'],
    date: new Date().toISOString().split('T')[0],
    createdBy: 'coach-1',
    exercises: [
      { id: 'we-4', exerciseId: 'ex-2', sets: 5, reps: '5' },
      { id: 'we-5', exerciseId: 'ex-5', sets: 4, reps: '6-8' },
    ],
  },
];

export const mockWorkoutLogs: WorkoutLog[] = [
  {
    id: 'log-1',
    workoutId: 'workout-1',
    athleteId: 'athlete-1',
    exerciseId: 'ex-1',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    weight: 80,
    notes: 'Sentito bene il petto',
    completed: true,
  },
  {
    id: 'log-2',
    workoutId: 'workout-1',
    athleteId: 'athlete-1',
    exerciseId: 'ex-4',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    notes: 'Ultima serie a cedimento',
    completed: true,
  },
];

export const mockProfiles: Profile[] = [
  {
    id: 'coach-1',
    name: 'Andrea Mancini',
    email: 'andrea.mancini@coach.com',
    role: 'coach',
    phone: '+39 333 1234567',
    bio: 'Personal trainer certificato con 10 anni di esperienza',
  },
  {
    id: 'athlete-1',
    name: 'Marco Rossi',
    email: 'marco.rossi@example.com',
    role: 'athlete',
    phone: '+39 333 7654321',
    bio: 'Appassionato di fitness e powerlifting',
  },
];
