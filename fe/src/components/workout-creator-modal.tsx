import { useState } from 'react';
import { X, ChevronRight, ChevronLeft, Calendar as CalendarIcon, User as UserIcon, Search, CheckSquare, Square } from 'lucide-react';
import { mockAthletes, mockExercises, mockWorkouts, mockWorkoutLogs } from '../lib/mock-data';
import { Workout, WorkoutExercise } from '../types';

type Step = 'athlete' | 'dates' | 'exercises';

interface WorkoutCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateWorkout: (workouts: Workout[]) => void;
  editWorkout?: Workout | null;
  onUpdateWorkout?: (workout: Workout) => void;
}

export function WorkoutCreatorModal({ isOpen, onClose, onCreateWorkout, editWorkout, onUpdateWorkout }: WorkoutCreatorModalProps) {
  const [currentStep, setCurrentStep] = useState<Step>('athlete');
  
  // Step 1: Athlete selection
  const [selectedAthletes, setSelectedAthletes] = useState<string[]>([]);
  const [workoutType, setWorkoutType] = useState<'individual' | 'group'>('individual');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Step 2: Dates selection
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [workoutName, setWorkoutName] = useState('');
  
  // Step 3: Exercises
  const [selectedExercises, setSelectedExercises] = useState<WorkoutExercise[]>([]);

  // Initialize edit mode
  useState(() => {
    if (editWorkout && isOpen) {
      setWorkoutName(editWorkout.name);
      setSelectedAthletes(editWorkout.athleteIds);
      setWorkoutType(editWorkout.type);
      setSelectedDates([editWorkout.date]);
      setSelectedExercises(editWorkout.exercises);
    }
  });

  // Filter athletes based on search
  const filteredAthletes = mockAthletes.filter((athlete) => {
    const query = searchQuery.toLowerCase();
    return (
      athlete.name.toLowerCase().includes(query) ||
      athlete.email.toLowerCase().includes(query)
    );
  });

  const toggleAthleteSelection = (athleteId: string) => {
    if (workoutType === 'individual') {
      setSelectedAthletes([athleteId]);
    } else {
      setSelectedAthletes(
        selectedAthletes.includes(athleteId)
          ? selectedAthletes.filter((id) => id !== athleteId)
          : [...selectedAthletes, athleteId]
      );
    }
  };

  const selectAllAthletes = () => {
    setSelectedAthletes(filteredAthletes.map((a) => a.id));
  };

  const deselectAllAthletes = () => {
    setSelectedAthletes([]);
  };

  const handleAddExercise = (exerciseId: string) => {
    const newExercise: WorkoutExercise = {
      id: `we-${Date.now()}-${Math.random()}`,
      exerciseId,
      sets: 3,
      reps: '10',
    };
    setSelectedExercises([...selectedExercises, newExercise]);
  };

  const handleRemoveExercise = (id: string) => {
    setSelectedExercises(selectedExercises.filter((e) => e.id !== id));
  };

  const handleUpdateExercise = (id: string, field: keyof WorkoutExercise, value: any) => {
    setSelectedExercises(
      selectedExercises.map((e) => (e.id === id ? { ...e, [field]: value } : e))
    );
  };

  const handleCreateWorkout = () => {
    if (workoutName && selectedAthletes.length > 0 && selectedExercises.length > 0 && selectedDates.length > 0) {
      if (editWorkout && onUpdateWorkout) {
        // Update existing workout
        const updatedWorkout: Workout = {
          ...editWorkout,
          name: workoutName,
          type: workoutType,
          athleteIds: selectedAthletes,
          exercises: selectedExercises,
          date: selectedDates[0], // Take first date for edit mode
        };
        onUpdateWorkout(updatedWorkout);
      } else {
        // Create new workouts
        const newWorkouts: Workout[] = selectedDates.map((date) => ({
          id: `workout-${Date.now()}-${date}`,
          name: workoutName,
          type: workoutType,
          athleteIds: selectedAthletes,
          exercises: selectedExercises,
          date: date,
          createdBy: 'coach-1',
        }));
        onCreateWorkout(newWorkouts);
      }
      resetAndClose();
    }
  };

  const resetAndClose = () => {
    setCurrentStep('athlete');
    setWorkoutName('');
    setSelectedAthletes([]);
    setSelectedDates([]);
    setSelectedExercises([]);
    setWorkoutType('individual');
    setSearchQuery('');
    onClose();
  };

  const toggleDate = (date: string) => {
    setSelectedDates(
      selectedDates.includes(date)
        ? selectedDates.filter((d) => d !== date)
        : [...selectedDates, date]
    );
  };

  const getNext7Days = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  // Get last workouts for selected athlete (for history reference)
  const getAthleteHistory = (athleteId: string) => {
    const athleteLogs = mockWorkoutLogs.filter((log) => log.athleteId === athleteId);
    const recentLogs = athleteLogs
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);

    return recentLogs.map((log) => {
      const exercise = mockExercises.find((e) => e.id === log.exerciseId);
      const workout = mockWorkouts.find((w) => w.id === log.workoutId);
      const workoutExercise = workout?.exercises.find((we) => we.exerciseId === log.exerciseId);
      
      return {
        ...log,
        exerciseName: exercise?.name,
        sets: workoutExercise?.sets,
        reps: workoutExercise?.reps,
      };
    });
  };

  const canGoNext = () => {
    if (currentStep === 'athlete') return selectedAthletes.length > 0;
    if (currentStep === 'dates') return selectedDates.length > 0 && workoutName.trim() !== '';
    return false;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-white/30">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className="text-gray-900">{editWorkout ? 'Modifica Scheda' : 'Crea Nuova Scheda'}</h2>
          <button
            onClick={resetAndClose}
            className="p-2 hover:bg-white/50 rounded-xl transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Progress Steps */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className={`flex items-center gap-2 ${currentStep === 'athlete' ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep === 'athlete' ? 'bg-blue-600 text-white' : 'bg-gray-200'
                }`}>
                  1
                </div>
                <span className="hidden sm:inline">Atleta</span>
              </div>
              <div className="flex-1 h-0.5 bg-gray-200 mx-2"></div>
              <div className={`flex items-center gap-2 ${currentStep === 'dates' ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep === 'dates' ? 'bg-blue-600 text-white' : 'bg-gray-200'
                }`}>
                  2
                </div>
                <span className="hidden sm:inline">Date</span>
              </div>
              <div className="flex-1 h-0.5 bg-gray-200 mx-2"></div>
              <div className={`flex items-center gap-2 ${currentStep === 'exercises' ? 'text-blue-600' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  currentStep === 'exercises' ? 'bg-blue-600 text-white' : 'bg-gray-200'
                }`}>
                  3
                </div>
                <span className="hidden sm:inline">Esercizi</span>
              </div>
            </div>
          </div>

          {/* Step 1: Athlete Selection */}
          {currentStep === 'athlete' && (
            <div>
              <h3 className="text-gray-900 mb-4">Seleziona Atleta/i</h3>
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Tipo Scheda</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setWorkoutType('individual');
                      setSelectedAthletes([]);
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all ${
                      workoutType === 'individual'
                        ? 'gradient-primary text-white border-transparent shadow-lg shadow-purple-500/30'
                        : 'border-white/30 text-gray-700 bg-white/30 hover:border-white/50'
                    }`}
                  >
                    <UserIcon className="w-4 h-4" />
                    Individuale
                  </button>
                  <button
                    onClick={() => {
                      setWorkoutType('group');
                      setSelectedAthletes([]);
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all ${
                      workoutType === 'group'
                        ? 'gradient-primary text-white border-transparent shadow-lg shadow-purple-500/30'
                        : 'border-white/30 text-gray-700 bg-white/30 hover:border-white/50'
                    }`}
                  >
                    <UserIcon className="w-4 h-4" />
                    Gruppo
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Cerca Atleta</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="glass-input w-full pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                    placeholder="Cerca per nome o email..."
                  />
                </div>
              </div>

              {/* Selection Summary */}
              {selectedAthletes.length > 0 && (
                <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-purple-200">
                  <div className="flex items-center justify-between">
                    <span className="text-purple-700">
                      {selectedAthletes.length} {selectedAthletes.length === 1 ? 'atleta selezionato' : 'atleti selezionati'}
                    </span>
                    {workoutType === 'group' && (
                      <button
                        onClick={deselectAllAthletes}
                        className="text-purple-600 hover:text-purple-800 text-sm transition-colors"
                      >
                        Deseleziona tutti
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Quick Actions for Group */}
              {workoutType === 'group' && filteredAthletes.length > 0 && (
                <div className="mb-4 flex gap-2">
                  <button
                    onClick={selectAllAthletes}
                    className="flex items-center gap-2 px-3 py-2 bg-white/50 hover:bg-white/70 text-gray-700 rounded-xl transition-all text-sm border border-white/30"
                  >
                    <CheckSquare className="w-4 h-4" />
                    Seleziona tutti ({filteredAthletes.length})
                  </button>
                  {selectedAthletes.length > 0 && (
                    <button
                      onClick={deselectAllAthletes}
                      className="flex items-center gap-2 px-3 py-2 bg-white/50 hover:bg-white/70 text-gray-700 rounded-xl transition-all text-sm border border-white/30"
                    >
                      <Square className="w-4 h-4" />
                      Deseleziona tutti
                    </button>
                  )}
                </div>
              )}

              {/* Athletes List */}
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredAthletes.length === 0 ? (
                  <div className="p-8 text-center text-gray-500 bg-white/20 rounded-xl">
                    {searchQuery ? 'Nessun atleta trovato con questi criteri' : 'Nessun atleta disponibile'}
                  </div>
                ) : (
                  filteredAthletes.map((athlete) => (
                    <label
                      key={athlete.id}
                      className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        selectedAthletes.includes(athlete.id)
                          ? 'gradient-primary text-white border-transparent shadow-lg shadow-purple-500/30'
                          : 'border-white/30 hover:border-white/50 bg-white/30'
                      }`}
                    >
                      <input
                        type={workoutType === 'individual' ? 'radio' : 'checkbox'}
                        checked={selectedAthletes.includes(athlete.id)}
                        onChange={() => toggleAthleteSelection(athlete.id)}
                        className="w-4 h-4"
                      />
                      <div className="flex-1 min-w-0">
                        <div className={`truncate ${selectedAthletes.includes(athlete.id) ? 'text-white' : 'text-gray-900'}`}>
                          {athlete.name}
                        </div>
                        <div className={`text-sm truncate ${selectedAthletes.includes(athlete.id) ? 'text-white/80' : 'text-gray-600'}`}>
                          {athlete.email}
                        </div>
                      </div>
                    </label>
                  ))
                )}
              </div>

              {/* Results count */}
              {searchQuery && filteredAthletes.length > 0 && (
                <div className="mt-3 text-sm text-gray-600 text-center">
                  Mostrando {filteredAthletes.length} di {mockAthletes.length} atleti
                </div>
              )}
            </div>
          )}

          {/* Step 2: Dates Selection */}
          {currentStep === 'dates' && (
            <div>
              <h3 className="text-gray-900 mb-4">Seleziona Date e Nome Scheda</h3>
              
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Nome Scheda</label>
                <input
                  type="text"
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  className="glass-input w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  placeholder="Es. Upper Body - Principianti"
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  Giorni di allenamento (seleziona uno o più giorni)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-96 overflow-y-auto">
                  {getNext7Days().map((date) => {
                    const dateObj = new Date(date);
                    const isSelected = selectedDates.includes(date);
                    return (
                      <button
                        key={date}
                        onClick={() => toggleDate(date)}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${
                          isSelected
                            ? 'gradient-primary text-white border-transparent shadow-lg shadow-purple-500/30'
                            : 'border-white/30 hover:border-white/50 bg-white/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <CalendarIcon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-gray-400'}`} />
                          <div>
                            <div className={isSelected ? 'text-white' : 'text-gray-900'}>
                              {dateObj.toLocaleDateString('it-IT', { weekday: 'long' })}
                            </div>
                            <div className={`text-sm ${isSelected ? 'text-white/80' : 'text-gray-600'}`}>
                              {dateObj.toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {selectedDates.length > 0 && (
                <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-purple-200 text-purple-700 text-sm">
                  {selectedDates.length} {selectedDates.length === 1 ? 'giorno selezionato' : 'giorni selezionati'}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Exercises */}
          {currentStep === 'exercises' && (
            <div>
              <h3 className="text-gray-900 mb-4">Compila la Scheda</h3>

              {/* Show athlete history if individual workout */}
              {workoutType === 'individual' && selectedAthletes.length === 1 && (
                <div className="mb-6 p-4 glass-card rounded-xl border border-white/30">
                  <h4 className="text-gray-900 mb-3">Ultimi Esercizi dell'Atleta</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {getAthleteHistory(selectedAthletes[0]).map((log) => (
                      <div
                        key={log.id}
                        className="p-3 bg-white/50 rounded-xl border border-white/30 text-sm"
                      >
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-gray-900">{log.exerciseName}</span>
                          <span className="text-gray-500 text-xs">
                            {new Date(log.date).toLocaleDateString('it-IT')}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-gray-600">
                          <span>{log.sets} serie × {log.reps} rip</span>
                          {log.weight && <span>{log.weight} kg</span>}
                        </div>
                        {log.notes && (
                          <div className="mt-1 text-gray-600 text-xs italic">
                            "{log.notes}"
                          </div>
                        )}
                      </div>
                    ))}
                    {getAthleteHistory(selectedAthletes[0]).length === 0 && (
                      <div className="text-gray-500 text-center py-4">
                        Nessuno storico disponibile per questo atleta
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Aggiungi Esercizi</label>
                <select
                  onChange={(e) => {
                    if (e.target.value) {
                      handleAddExercise(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="glass-input w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                >
                  <option value="">+ Seleziona esercizio</option>
                  {mockExercises.map((exercise) => (
                    <option key={exercise.id} value={exercise.id}>
                      {exercise.name} - {exercise.category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Selected Exercises */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {selectedExercises.map((workoutEx) => {
                  const exercise = mockExercises.find((e) => e.id === workoutEx.exerciseId);
                  return (
                    <div
                      key={workoutEx.id}
                      className="p-4 bg-white/50 rounded-xl border border-white/30"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <div className="text-gray-900 mb-3">{exercise?.name}</div>
                          <div className="flex flex-col sm:flex-row gap-3">
                            <div>
                              <label className="block text-gray-600 text-sm mb-1">Serie</label>
                              <input
                                type="number"
                                value={workoutEx.sets}
                                onChange={(e) =>
                                  handleUpdateExercise(
                                    workoutEx.id,
                                    'sets',
                                    parseInt(e.target.value)
                                  )
                                }
                                className="w-20 px-3 py-2 glass-input rounded-xl"
                                min="1"
                              />
                            </div>
                            <div>
                              <label className="block text-gray-600 text-sm mb-1">
                                Ripetizioni
                              </label>
                              <input
                                type="text"
                                value={workoutEx.reps}
                                onChange={(e) =>
                                  handleUpdateExercise(workoutEx.id, 'reps', e.target.value)
                                }
                                className="w-32 px-3 py-2 glass-input rounded-xl"
                                placeholder="8-10"
                              />
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleRemoveExercise(workoutEx.id)}
                          className="p-2 text-red-600 hover:bg-red-50/70 rounded-xl"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                {selectedExercises.length === 0 && (
                  <div className="p-8 text-center text-gray-500 border-2 border-dashed border-white/30 rounded-xl bg-white/20">
                    Nessun esercizio aggiunto. Seleziona degli esercizi dal menu sopra.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer with navigation */}
        <div className="flex justify-between p-6 border-t border-white/20">
          <div className="flex gap-2">
            {currentStep !== 'athlete' && (
              <button
                onClick={() => {
                  if (currentStep === 'dates') setCurrentStep('athlete');
                  if (currentStep === 'exercises') setCurrentStep('dates');
                }}
                className="flex items-center gap-2 px-4 py-2 bg-white/70 text-gray-700 rounded-xl hover:bg-white/90 hover:shadow-md transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                Indietro
              </button>
            )}
            <button
              onClick={resetAndClose}
              className="px-4 py-2 bg-white/70 text-gray-700 rounded-xl hover:bg-white/90 hover:shadow-md transition-all"
            >
              Annulla
            </button>
          </div>
          
          <div>
            {currentStep !== 'exercises' ? (
              <button
                onClick={() => {
                  if (currentStep === 'athlete') setCurrentStep('dates');
                  if (currentStep === 'dates') setCurrentStep('exercises');
                }}
                disabled={!canGoNext()}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                  canGoNext()
                    ? 'gradient-primary text-white hover:shadow-xl hover:shadow-purple-500/30 shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Avanti
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleCreateWorkout}
                disabled={selectedExercises.length === 0}
                className={`px-4 py-2 rounded-xl transition-all ${
                  selectedExercises.length > 0
                    ? 'gradient-success text-white hover:shadow-xl hover:shadow-green-500/30 shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {editWorkout ? 'Salva Modifiche' : 'Crea Scheda'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}