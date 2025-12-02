export interface Athlete {
  id: string;
  name: string;
  email: string;
  joinedDate: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  description: string;
  hasWeight: boolean;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  sets: number;
  reps: string;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  type: 'individual' | 'group';
  athleteIds: string[];
  exercises: WorkoutExercise[];
  date: string;
  createdBy: string;
}

export interface WorkoutLog {
  id: string;
  workoutId: string;
  athleteId: string;
  exerciseId: string;
  date: string;
  weight?: number;
  notes?: string;
  completed: boolean;
}

export interface Profile {
  id: string;
  name: string;
  email: string;
  role: 'coach' | 'athlete';
  phone?: string;
  bio?: string;
}
