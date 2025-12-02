import { useState } from 'react';
import { Plus, Calendar, ChevronLeft, ChevronRight, Edit, X } from 'lucide-react';
import { mockAthletes, mockExercises, mockWorkouts } from '../lib/mock-data';
import { Workout } from '../types';
import { WorkoutCreatorModal } from './workout-creator-modal';

export function WorkoutCreator() {
  const [workouts, setWorkouts] = useState<Workout[]>(mockWorkouts);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');

  const handleDeleteWorkout = (id: string) => {
    setWorkouts(workouts.filter((w) => w.id !== id));
  };

  const handleCreateWorkouts = (newWorkouts: Workout[]) => {
    setWorkouts([...workouts, ...newWorkouts]);
  };

  const handleUpdateWorkout = (updatedWorkout: Workout) => {
    setWorkouts(workouts.map((w) => (w.id === updatedWorkout.id ? updatedWorkout : w)));
    setEditingWorkout(null);
  };

  const handleEditWorkout = (workout: Workout) => {
    setEditingWorkout(workout);
    setShowCreateModal(true);
  };

  const getNext7Days = () => {
    const dates = [];
    const today = new Date(selectedDate);
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const goToPreviousWeek = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() - 7);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const goToNextWeek = () => {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() + 7);
    setSelectedDate(date.toISOString().split('T')[0]);
  };

  const goToToday = () => {
    const today = new Date();
    setSelectedDate(today.toISOString().split('T')[0]);
  };

  const getWorkoutsForDate = (date: string) => {
    return workouts.filter((w) => w.date === date);
  };

  const isToday = (date: string) => {
    const today = new Date().toISOString().split('T')[0];
    return date === today;
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
          <div>
            <h2 className="text-gray-900 mb-2">Gestione Schede</h2>
            <p className="text-gray-600">Crea e gestisci schede di allenamento</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode(viewMode === 'calendar' ? 'list' : 'calendar')}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 text-gray-700 rounded-xl hover:bg-white/90 hover:shadow-md transition-all border border-white/30"
            >
              <Calendar className="w-4 h-4" />
              {viewMode === 'calendar' ? 'Lista' : 'Calendario'}
            </button>
            <button
              onClick={() => {
                setEditingWorkout(null);
                setShowCreateModal(true);
              }}
              className="flex items-center justify-center gap-2 px-4 py-2 gradient-primary text-white rounded-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all shadow-lg shimmer"
            >
              <Plus className="w-4 h-4" />
              Nuova Scheda
            </button>
          </div>
        </div>

        {viewMode === 'calendar' ? (
          <>
            {/* Calendar Navigation */}
            <div className="glass-card rounded-2xl p-4 mb-4 shadow-lg">
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={goToPreviousWeek}
                  className="p-2 bg-white/50 hover:bg-white/70 rounded-xl transition-all"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-700" />
                </button>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-900">
                    {new Date(selectedDate).toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })}
                  </span>
                  <button
                    onClick={goToToday}
                    className="ml-2 px-3 py-1 text-sm bg-white/50 hover:bg-white/70 text-gray-700 rounded-lg transition-all"
                  >
                    Oggi
                  </button>
                </div>
                <button
                  onClick={goToNextWeek}
                  className="p-2 bg-white/50 hover:bg-white/70 rounded-xl transition-all"
                >
                  <ChevronRight className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {getNext7Days().map((date) => {
                const dateObj = new Date(date);
                const dayWorkouts = getWorkoutsForDate(date);
                const today = isToday(date);

                return (
                  <div
                    key={date}
                    className={`glass-card rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all ${
                      today ? 'ring-2 ring-purple-500 ring-offset-2' : ''
                    }`}
                  >
                    <div className="mb-3">
                      <div className={`text-sm ${today ? 'text-purple-600' : 'text-gray-500'}`}>
                        {dateObj.toLocaleDateString('it-IT', { weekday: 'short' }).toUpperCase()}
                      </div>
                      <div className={`text-gray-900 flex items-baseline gap-2`}>
                        <span className="text-2xl">{dateObj.getDate()}</span>
                        <span className="text-sm text-gray-600">
                          {dateObj.toLocaleDateString('it-IT', { month: 'short' })}
                        </span>
                      </div>
                    </div>

                    {dayWorkouts.length === 0 ? (
                      <div className="p-4 text-center text-gray-400 text-sm border-2 border-dashed border-white/30 rounded-xl">
                        Nessuna scheda
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {dayWorkouts.map((workout) => (
                          <div
                            key={workout.id}
                            className="p-3 bg-white/50 rounded-xl border border-white/30 hover:bg-white/70 transition-all group"
                          >
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="flex-1 min-w-0">
                                <div className="text-gray-900 text-sm truncate">
                                  {workout.name}
                                </div>
                                <span
                                  className={`inline-block px-2 py-0.5 rounded-full text-xs mt-1 ${
                                    workout.type === 'individual'
                                      ? 'bg-blue-100 text-blue-700'
                                      : 'bg-purple-100 text-purple-700'
                                  }`}
                                >
                                  {workout.type === 'individual' ? 'Individuale' : 'Gruppo'}
                                </span>
                              </div>
                              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                  onClick={() => handleEditWorkout(workout)}
                                  className="p-1.5 text-blue-600 hover:bg-blue-50/70 rounded-lg transition-all"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteWorkout(workout.id)}
                                  className="p-1.5 text-red-600 hover:bg-red-50/70 rounded-lg transition-all"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                            <div className="text-xs text-gray-600">
                              {workout.athleteIds.length} atleta/i · {workout.exercises.length} esercizi
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* List View */
          <div className="space-y-4">
            {workouts.length === 0 ? (
              <div className="p-8 text-center text-gray-500 glass-card rounded-2xl shadow-lg">
                Nessuna scheda creata. Clicca su "Nuova Scheda" per iniziare.
              </div>
            ) : (
              workouts
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .map((workout) => (
                  <div
                    key={workout.id}
                    className="p-4 md:p-6 glass-card rounded-2xl hover:shadow-xl transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="text-gray-900">{workout.name}</h3>
                          <span
                            className={`px-3 py-1 rounded-full text-sm shadow-sm ${
                              workout.type === 'individual'
                                ? 'gradient-blue text-white'
                                : 'gradient-purple text-gray-800'
                            }`}
                          >
                            {workout.type === 'individual' ? 'Individuale' : 'Gruppo'}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-1">
                          Data: {new Date(workout.date).toLocaleDateString('it-IT', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                        <p className="text-gray-600 break-words">
                          Atleti:{' '}
                          {workout.athleteIds
                            .map(
                              (id) => mockAthletes.find((a) => a.id === id)?.name || 'Sconosciuto'
                            )
                            .join(', ')}
                        </p>
                      </div>
                      <div className="flex gap-2 self-start">
                        <button
                          onClick={() => handleEditWorkout(workout)}
                          className="p-2 text-blue-600 hover:bg-blue-50/70 rounded-xl transition-all"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDeleteWorkout(workout.id)}
                          className="p-2 text-red-600 hover:bg-red-50/70 rounded-xl transition-all"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-gray-700 mb-2">Esercizi:</div>
                      {workout.exercises.map((workoutEx) => {
                        const exercise = mockExercises.find((e) => e.id === workoutEx.exerciseId);
                        return (
                          <div
                            key={workoutEx.id}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-3 bg-white/50 rounded-xl"
                          >
                            <span className="text-gray-900">{exercise?.name}</span>
                            <span className="text-gray-600 text-sm sm:text-base">
                              {workoutEx.sets} serie × {workoutEx.reps} rip
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      <WorkoutCreatorModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setEditingWorkout(null);
        }}
        onCreateWorkout={handleCreateWorkouts}
        editWorkout={editingWorkout}
        onUpdateWorkout={handleUpdateWorkout}
      />
    </div>
  );
}
