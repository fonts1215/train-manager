import { useState } from 'react';
import { Calendar, Weight, MessageSquare, Search } from 'lucide-react';
import { mockAthletes, mockWorkouts, mockExercises, mockWorkoutLogs } from '../lib/mock-data';

export function AthleteHistory() {
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [workoutLogs] = useState(mockWorkoutLogs);

  const selectedAthlete = mockAthletes.find((a) => a.id === selectedAthleteId);
  
  // Filter athletes based on search query
  const filteredAthletes = mockAthletes.filter((athlete) =>
    athlete.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    athlete.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const athleteLogs = selectedAthleteId ? workoutLogs.filter((log) => log.athleteId === selectedAthleteId) : [];
  
  // Group logs by date
  const logsByDate = athleteLogs.reduce((acc, log) => {
    if (!acc[log.date]) {
      acc[log.date] = [];
    }
    acc[log.date].push(log);
    return acc;
  }, {} as Record<string, typeof workoutLogs>);

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h2 className="text-gray-900 mb-2">Storico Allenamenti</h2>
          <p className="text-gray-600">Visualizza lo storico degli allenamenti degli atleti</p>
        </div>

        {/* Search Athletes */}
        <div className="mb-4 glass-card rounded-2xl p-4 shadow-lg">
          <label className="block text-gray-700 mb-2">Cerca Atleta</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca per nome o email..."
              className="glass-input w-full pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>
          {searchQuery && (
            <div className="mt-2 text-sm text-gray-600">
              {filteredAthletes.length} {filteredAthletes.length === 1 ? 'atleta trovato' : 'atleti trovati'}
            </div>
          )}
        </div>

        {/* Athlete Selector */}
        <div className="mb-6 glass-card rounded-2xl p-4 shadow-lg">
          <label className="block text-gray-700 mb-2">Seleziona Atleta</label>
          <select
            value={selectedAthleteId}
            onChange={(e) => setSelectedAthleteId(e.target.value)}
            className="glass-input w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          >
            <option value="">-- Seleziona un atleta --</option>
            {filteredAthletes.length === 0 ? (
              <option disabled>Nessun atleta trovato</option>
            ) : (
              filteredAthletes.map((athlete) => (
                <option key={athlete.id} value={athlete.id}>
                  {athlete.name} - {athlete.email}
                </option>
              ))
            )}
          </select>
        </div>

        {/* Athlete Info Card */}
        {selectedAthlete && (
          <div className="mb-6 p-4 md:p-6 glass-card rounded-2xl shadow-lg">
            <h3 className="text-gray-900 mb-2">{selectedAthlete.name}</h3>
            <p className="text-gray-600 break-words">{selectedAthlete.email}</p>
            <p className="text-gray-600">
              Iscritto dal {new Date(selectedAthlete.joinedDate).toLocaleDateString('it-IT')}
            </p>
          </div>
        )}

        {/* Workout History */}
        {!selectedAthleteId ? (
          <div className="p-8 glass-card rounded-2xl shadow-lg text-center">
            <p className="text-gray-600">Seleziona un atleta per visualizzare il suo storico</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.keys(logsByDate).length === 0 ? (
              <div className="p-8 glass-card rounded-2xl shadow-lg text-center">
                <p className="text-gray-600">Nessun allenamento registrato per questo atleta</p>
              </div>
            ) : (
              Object.entries(logsByDate)
                .sort(([dateA], [dateB]) => new Date(dateB).getTime() - new Date(dateA).getTime())
                .map(([date, logs]) => (
                  <div key={date} className="glass-card rounded-2xl overflow-hidden shadow-lg">
                    {/* Date Header */}
                    <div className="p-4 bg-white/50 border-b border-white/30">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-purple-600" />
                        <span className="text-gray-900">
                          {new Date(date).toLocaleDateString('it-IT', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>

                    {/* Exercise Logs */}
                    <div className="p-4 md:p-6 space-y-4">
                      {logs.map((log) => {
                        const exercise = mockExercises.find((e) => e.id === log.exerciseId);
                        const workout = mockWorkouts.find((w) => w.id === log.workoutId);
                        const workoutExercise = workout?.exercises.find(
                          (we) => we.exerciseId === log.exerciseId
                        );

                        return (
                          <div
                            key={log.id}
                            className="p-4 bg-white/50 rounded-xl border border-white/30"
                          >
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3">
                              <div>
                                <h4 className="text-gray-900 mb-1">{exercise?.name}</h4>
                                <p className="text-gray-600">
                                  {workoutExercise?.sets} serie × {workoutExercise?.reps} ripetizioni
                                </p>
                              </div>
                              <span
                                className={`px-3 py-1 rounded-full text-sm w-fit ${
                                  log.completed
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-100 text-gray-700'
                                }`}
                              >
                                {log.completed ? 'Completato' : 'Non completato'}
                              </span>
                            </div>

                            {log.weight && (
                              <div className="flex items-center gap-2 mb-2 text-gray-700">
                                <Weight className="w-4 h-4" />
                                <span>Peso utilizzato: {log.weight} kg</span>
                              </div>
                            )}

                            {log.notes && (
                              <div className="flex items-start gap-2 text-gray-700">
                                <MessageSquare className="w-4 h-4 mt-1 flex-shrink-0" />
                                <div>
                                  <div className="text-gray-600 mb-1">Note dell'atleta:</div>
                                  <p className="text-gray-900">{log.notes}</p>
                                </div>
                              </div>
                            )}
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
    </div>
  );
}