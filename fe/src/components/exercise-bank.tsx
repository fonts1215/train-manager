import { useState } from 'react';
import { Plus, Search, Tag, Trash2, Edit2, Check, X } from 'lucide-react';
import { mockExercises } from '../lib/mock-data';
import { Exercise } from '../types';

export function ExerciseBank() {
  const [exercises, setExercises] = useState<Exercise[]>(mockExercises);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newExercise, setNewExercise] = useState({
    name: '',
    category: '',
    description: '',
    hasWeight: true,
  });

  const categories = Array.from(new Set(exercises.map((e) => e.category)));

  const filteredExercises = exercises.filter(
    (exercise) =>
      exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exercise.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddExercise = () => {
    if (newExercise.name && newExercise.category) {
      const exercise: Exercise = {
        id: `ex-${Date.now()}`,
        ...newExercise,
      };
      setExercises([...exercises, exercise]);
      setNewExercise({ name: '', category: '', description: '', hasWeight: true });
      setShowAddForm(false);
    }
  };

  const handleDeleteExercise = (id: string) => {
    setExercises(exercises.filter((e) => e.id !== id));
  };

  const handleUpdateExercise = (id: string, updates: Partial<Exercise>) => {
    setExercises(exercises.map((e) => (e.id === id ? { ...e, ...updates } : e)));
    setEditingId(null);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
          <div>
            <h2 className="text-gray-900 mb-2">Banca Esercizi</h2>
            <p className="text-gray-600">Gestisci il tuo database di esercizi</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nuovo Esercizio
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca esercizi..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Add Exercise Form */}
        {showAddForm && (
          <div className="mb-6 p-4 md:p-6 bg-white rounded-lg border border-gray-200">
            <h3 className="text-gray-900 mb-4">Nuovo Esercizio</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Nome Esercizio</label>
                <input
                  type="text"
                  value={newExercise.name}
                  onChange={(e) =>
                    setNewExercise({ ...newExercise, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Es. Panca Piana"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Categoria</label>
                <input
                  type="text"
                  value={newExercise.category}
                  onChange={(e) =>
                    setNewExercise({ ...newExercise, category: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Es. Petto, Gambe, Dorso..."
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Descrizione</label>
                <textarea
                  value={newExercise.description}
                  onChange={(e) =>
                    setNewExercise({ ...newExercise, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Descrizione dell'esercizio..."
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="hasWeight"
                  checked={newExercise.hasWeight}
                  onChange={(e) =>
                    setNewExercise({ ...newExercise, hasWeight: e.target.checked })
                  }
                  className="w-4 h-4 text-blue-600"
                />
                <label htmlFor="hasWeight" className="text-gray-700">
                  Prevede l'uso di peso
                </label>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddExercise}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Salva
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setNewExercise({ name: '', category: '', description: '', hasWeight: true });
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Annulla
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Exercises Grid */}
        <div className="grid gap-4">
          {filteredExercises.map((exercise) => (
            <div
              key={exercise.id}
              className="p-4 md:p-6 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
            >
              {editingId === exercise.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    defaultValue={exercise.name}
                    onBlur={(e) =>
                      handleUpdateExercise(exercise.id, { name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingId(null)}
                      className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2">{exercise.name}</h3>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Tag className="w-4 h-4 text-blue-600" />
                      <span className="text-blue-600">{exercise.category}</span>
                      {exercise.hasWeight && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                          Con peso
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600">{exercise.description}</p>
                  </div>
                  <div className="flex gap-2 self-start">
                    <button
                      onClick={() => setEditingId(exercise.id)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteExercise(exercise.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}