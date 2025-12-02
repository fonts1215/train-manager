import { useState } from 'react';
import { TrendingUp, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { mockWorkoutLogs, mockExercises } from '../lib/mock-data';

interface AthleteStatisticsProps {
  userId: string;
}

export function AthleteStatistics({ userId }: AthleteStatisticsProps) {
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>('');

  // Get all logs for the athlete
  const athleteLogs = mockWorkoutLogs.filter(
    (log) => log.athleteId === userId && log.weight
  );

  // Get unique exercises that the athlete has logged with weight
  const exercisesWithLogs = Array.from(
    new Set(athleteLogs.map((log) => log.exerciseId))
  ).map((exerciseId) => mockExercises.find((e) => e.id === exerciseId))
  .filter((e) => e !== undefined);

  // Prepare chart data for selected exercise
  const getChartData = (exerciseId: string) => {
    const exerciseLogs = athleteLogs
      .filter((log) => log.exerciseId === exerciseId)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return exerciseLogs.map((log) => ({
      date: new Date(log.date).toLocaleDateString('it-IT', {
        day: '2-digit',
        month: '2-digit',
      }),
      peso: log.weight,
      fullDate: log.date,
    }));
  };

  // Calculate statistics
  const getExerciseStats = (exerciseId: string) => {
    const exerciseLogs = athleteLogs.filter((log) => log.exerciseId === exerciseId);
    const weights = exerciseLogs.map((log) => log.weight!);
    
    if (weights.length === 0) return null;

    const maxWeight = Math.max(...weights);
    const minWeight = Math.min(...weights);
    const avgWeight = weights.reduce((a, b) => a + b, 0) / weights.length;
    const lastWeight = weights[weights.length - 1];
    const firstWeight = weights[0];
    const progress = lastWeight - firstWeight;

    return {
      maxWeight,
      minWeight,
      avgWeight: avgWeight.toFixed(1),
      lastWeight,
      progress: progress.toFixed(1),
      totalSessions: weights.length,
    };
  };

  const chartData = selectedExerciseId ? getChartData(selectedExerciseId) : [];
  const stats = selectedExerciseId ? getExerciseStats(selectedExerciseId) : null;
  const selectedExercise = mockExercises.find((e) => e.id === selectedExerciseId);

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-gray-900 mb-2">Statistiche Performance</h2>
          <p className="text-gray-600">Monitora i tuoi progressi nel tempo</p>
        </div>

        {/* Exercise Selector */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-2">Seleziona Esercizio</label>
          <select
            value={selectedExerciseId}
            onChange={(e) => setSelectedExerciseId(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Scegli un esercizio --</option>
            {exercisesWithLogs.map((exercise) => (
              <option key={exercise!.id} value={exercise!.id}>
                {exercise!.name} ({exercise!.category})
              </option>
            ))}
          </select>
        </div>

        {!selectedExerciseId ? (
          <div className="p-12 bg-white rounded-lg border border-gray-200 text-center">
            <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-gray-900 mb-2">Seleziona un esercizio</h3>
            <p className="text-gray-600">
              Scegli un esercizio dal menu sopra per visualizzare le statistiche e i progressi
            </p>
          </div>
        ) : chartData.length === 0 ? (
          <div className="p-12 bg-white rounded-lg border border-gray-200 text-center">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-gray-900 mb-2">Nessun dato disponibile</h3>
            <p className="text-gray-600">
              Non hai ancora registrato allenamenti con peso per questo esercizio
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Cards */}
            {stats && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <div className="text-gray-600 text-sm mb-1">Peso Max</div>
                  <div className="text-gray-900">{stats.maxWeight} kg</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <div className="text-gray-600 text-sm mb-1">Peso Min</div>
                  <div className="text-gray-900">{stats.minWeight} kg</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <div className="text-gray-600 text-sm mb-1">Media</div>
                  <div className="text-gray-900">{stats.avgWeight} kg</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <div className="text-gray-600 text-sm mb-1">Ultimo</div>
                  <div className="text-gray-900">{stats.lastWeight} kg</div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <div className="text-gray-600 text-sm mb-1">Progresso</div>
                  <div className={`${
                    parseFloat(stats.progress) > 0 ? 'text-green-600' : parseFloat(stats.progress) < 0 ? 'text-red-600' : 'text-gray-900'
                  }`}>
                    {parseFloat(stats.progress) > 0 ? '+' : ''}{stats.progress} kg
                  </div>
                </div>
                <div className="p-4 bg-white rounded-lg border border-gray-200">
                  <div className="text-gray-600 text-sm mb-1">Sessioni</div>
                  <div className="text-gray-900">{stats.totalSessions}</div>
                </div>
              </div>
            )}

            {/* Chart */}
            <div className="p-6 bg-white rounded-lg border border-gray-200">
              <h3 className="text-gray-900 mb-4">
                Andamento Peso - {selectedExercise?.name}
              </h3>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#6b7280"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      stroke="#6b7280"
                      style={{ fontSize: '12px' }}
                      label={{ value: 'Peso (kg)', angle: -90, position: 'insideLeft' }}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                      }}
                      labelFormatter={(label, payload) => {
                        if (payload && payload.length > 0) {
                          const fullDate = payload[0].payload.fullDate;
                          return new Date(fullDate).toLocaleDateString('it-IT', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          });
                        }
                        return label;
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="peso" 
                      stroke="#2563eb" 
                      strokeWidth={2}
                      dot={{ fill: '#2563eb', r: 4 }}
                      activeDot={{ r: 6 }}
                      name="Peso (kg)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Performance Insights */}
            {stats && (
              <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                <h3 className="text-gray-900 mb-3 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Analisi Performance
                </h3>
                <div className="space-y-2 text-gray-700">
                  {parseFloat(stats.progress) > 0 && (
                    <p>
                      🎉 Ottimo lavoro! Hai aumentato il peso di <strong>{stats.progress} kg</strong> rispetto alla prima sessione.
                    </p>
                  )}
                  {parseFloat(stats.progress) < 0 && (
                    <p>
                      💪 Il peso è diminuito di <strong>{Math.abs(parseFloat(stats.progress))} kg</strong>. Potrebbe essere un periodo di recupero o cambio di strategia.
                    </p>
                  )}
                  {parseFloat(stats.progress) === 0 && (
                    <p>
                      ⚖️ Il peso è rimasto costante. Mantieni la consistenza e valuta con il tuo allenatore se è il momento di aumentare.
                    </p>
                  )}
                  <p>
                    Hai completato <strong>{stats.totalSessions} sessioni</strong> di {selectedExercise?.name}.
                  </p>
                  {stats.lastWeight === stats.maxWeight && (
                    <p>
                      🏆 L'ultima sessione è stata la tua migliore in termini di peso utilizzato!
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
