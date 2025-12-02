import { useState } from 'react';
import { Dumbbell, Check, Weight, MessageSquare, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockWorkouts, mockExercises, mockWorkoutLogs } from '../lib/mock-data';
import { WorkoutLog } from '../types';

interface TodayWorkoutsProps {
  userId: string;
}

export function TodayWorkouts({ userId }: TodayWorkoutsProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLog[]>(mockWorkoutLogs);

  // Get workouts for the selected date
  const dateWorkouts = mockWorkouts.filter(
    (workout) => workout.athleteIds.includes(userId) && workout.date === selectedDate
  );

  const handleLogExercise = (
    workoutId: string,
    exerciseId: string,
    weight?: number,
    notes?: string
  ) => {
    const existingLog = workoutLogs.find(
      (log) =>
        log.workoutId === workoutId &&
        log.exerciseId === exerciseId &&
        log.athleteId === userId &&
        log.date === selectedDate
    );

    if (existingLog) {
      setWorkoutLogs(
        workoutLogs.map((log) =>
          log.id === existingLog.id
            ? { ...log, weight, notes, completed: true }
            : log
        )
      );
    } else {
      const newLog: WorkoutLog = {
        id: `log-${Date.now()}`,
        workoutId,
        athleteId: userId,
        exerciseId,
        date: selectedDate,
        weight,
        notes,
        completed: true,
      };
      setWorkoutLogs([...workoutLogs, newLog]);
    }
  };

  const getExerciseLog = (workoutId: string, exerciseId: string) => {
    return workoutLogs.find(
      (log) =>
        log.workoutId === workoutId &&
        log.exerciseId === exerciseId &&
        log.athleteId === userId &&
        log.date === selectedDate
    );
  };

  const changeDate = (days: number) => {
    const currentDate = new Date(selectedDate);
    currentDate.setDate(currentDate.getDate() + days);
    setSelectedDate(currentDate.toISOString().split('T')[0]);
  };

  const isToday = selectedDate === new Date().toISOString().split('T')[0];

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h2 className="text-gray-900 mb-4">I Tuoi Allenamenti</h2>
          
          {/* Date Navigator */}
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => changeDate(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex-1 flex items-center justify-center gap-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div className="text-center">
                <p className="text-gray-900">
                  {new Date(selectedDate).toLocaleDateString('it-IT', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                {isToday && (
                  <span className="text-blue-600 text-sm">Oggi</span>
                )}
              </div>
            </div>

            <button
              onClick={() => changeDate(1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Date Buttons */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedDate(new Date().toISOString().split('T')[0])}
              className={`px-3 py-1 rounded-lg transition-colors text-sm ${
                isToday
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Oggi
            </button>
            <button
              onClick={() => {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                setSelectedDate(yesterday.toISOString().split('T')[0]);
              }}
              className="px-3 py-1 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors text-sm"
            >
              Ieri
            </button>
            <button
              onClick={() => {
                const tomorrow = new Date();
                tomorrow.setDate(tomorrow.getDate() + 1);
                setSelectedDate(tomorrow.toISOString().split('T')[0]);
              }}
              className="px-3 py-1 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors text-sm"
            >
              Domani
            </button>
          </div>
        </div>

        {dateWorkouts.length === 0 ? (
          <div className="p-8 md:p-12 bg-white rounded-lg border border-gray-200 text-center">
            <Dumbbell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-gray-900 mb-2">Nessun allenamento programmato</h3>
            <p className="text-gray-600">
              Non hai allenamenti programmati per questa data.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {dateWorkouts.map((workout) => (
              <div
                key={workout.id}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden"
              >
                {/* Workout Header */}
                <div className="p-4 md:p-6 bg-gray-50 border-b border-gray-200">
                  <h3 className="text-gray-900 mb-2">{workout.name}</h3>
                  <div className="flex flex-wrap items-center gap-2 md:gap-4 text-gray-600">
                    <span>{workout.exercises.length} esercizi</span>
                    {workout.type === 'group' && (
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                        Scheda di Gruppo
                      </span>
                    )}
                  </div>
                </div>

                {/* Exercises */}
                <div className="p-4 md:p-6 space-y-4">
                  {workout.exercises.map((workoutEx) => {
                    const exercise = mockExercises.find(
                      (e) => e.id === workoutEx.exerciseId
                    );
                    const log = getExerciseLog(workout.id, workoutEx.exerciseId);
                    const isLogged = !!log;

                    return (
                      <ExerciseCard
                        key={workoutEx.id}
                        exercise={exercise!}
                        workoutExercise={workoutEx}
                        log={log}
                        isLogged={isLogged}
                        onLog={(weight, notes) =>
                          handleLogExercise(workout.id, workoutEx.exerciseId, weight, notes)
                        }
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ExerciseCardProps {
  exercise: any;
  workoutExercise: any;
  log?: WorkoutLog;
  isLogged: boolean;
  onLog: (weight?: number, notes?: string) => void;
}

function ExerciseCard({
  exercise,
  workoutExercise,
  log,
  isLogged,
  onLog,
}: ExerciseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [weight, setWeight] = useState(log?.weight?.toString() || '');
  const [notes, setNotes] = useState(log?.notes || '');

  const handleSave = () => {
    onLog(exercise.hasWeight && weight ? parseFloat(weight) : undefined, notes);
    setIsExpanded(false);
  };

  return (
    <div className={`border border-gray-200 rounded-lg ${isLogged ? 'bg-green-50' : 'bg-white'}`}>
      {/* Exercise Header */}
      <div className="p-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="text-gray-900">{exercise.name}</h4>
              {isLogged && (
                <Check className="w-5 h-5 text-green-600" />
              )}
            </div>
            <p className="text-gray-600">
              {workoutExercise.sets} serie × {workoutExercise.reps} ripetizioni
            </p>
            <p className="text-gray-600 text-sm mt-1">{exercise.description}</p>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`px-4 py-2 rounded-lg transition-colors whitespace-nowrap ${
              isLogged
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isLogged ? 'Modifica' : 'Registra'}
          </button>
        </div>

        {/* Logged Data Preview */}
        {isLogged && log && !isExpanded && (
          <div className="mt-3 pt-3 border-t border-green-200">
            {log.weight && (
              <div className="flex items-center gap-2 text-gray-700 mb-1">
                <Weight className="w-4 h-4" />
                <span>Peso: {log.weight} kg</span>
              </div>
            )}
            {log.notes && (
              <div className="flex items-start gap-2 text-gray-700">
                <MessageSquare className="w-4 h-4 mt-1 flex-shrink-0" />
                <span className="break-words">{log.notes}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Log Form */}
      {isExpanded && (
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="space-y-4">
            {exercise.hasWeight && (
              <div>
                <label className="block text-gray-700 mb-2">Peso Utilizzato (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Es. 80"
                  step="0.5"
                />
              </div>
            )}
            <div>
              <label className="block text-gray-700 mb-2">Note</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                placeholder="Aggiungi note sull'esecuzione, sensazioni, ecc..."
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Salva
              </button>
              <button
                onClick={() => setIsExpanded(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Annulla
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
