import { useState } from 'react';
import { Plus, Mail, Calendar, Trash2, Search } from 'lucide-react';
import { mockAthletes } from '../lib/mock-data';
import { Athlete } from '../types';

export function AthleteManagement() {
  const [athletes, setAthletes] = useState<Athlete[]>(mockAthletes);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAthlete, setNewAthlete] = useState({ name: '', email: '' });
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddAthlete = () => {
    if (newAthlete.name && newAthlete.email) {
      const athlete: Athlete = {
        id: `athlete-${Date.now()}`,
        name: newAthlete.name,
        email: newAthlete.email,
        joinedDate: new Date().toISOString().split('T')[0],
      };
      setAthletes([...athletes, athlete]);
      setNewAthlete({ name: '', email: '' });
      setShowAddForm(false);
    }
  };

  const handleRemoveAthlete = (id: string) => {
    setAthletes(athletes.filter((a) => a.id !== id));
  };

  // Filter athletes based on search
  const filteredAthletes = athletes.filter((athlete) => {
    const query = searchQuery.toLowerCase();
    return (
      athlete.name.toLowerCase().includes(query) ||
      athlete.email.toLowerCase().includes(query)
    );
  });

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
          <div>
            <h2 className="text-gray-900 mb-2">Gestione Atleti</h2>
            <p className="text-gray-600">Aggiungi e gestisci i tuoi atleti</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 gradient-primary text-white rounded-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all shadow-lg"
          >
            <Plus className="w-4 h-4" />
            Aggiungi Atleta
          </button>
        </div>

        {/* Add Athlete Form */}
        {showAddForm && (
          <div className="mb-6 p-4 md:p-6 glass-card rounded-2xl shadow-xl">
            <h3 className="text-gray-900 mb-4">Nuovo Atleta</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Nome</label>
                <input
                  type="text"
                  value={newAthlete.name}
                  onChange={(e) =>
                    setNewAthlete({ ...newAthlete, name: e.target.value })
                  }
                  className="glass-input w-full px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  placeholder="Nome completo"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={newAthlete.email}
                  onChange={(e) =>
                    setNewAthlete({ ...newAthlete, email: e.target.value })
                  }
                  className="glass-input w-full px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  placeholder="email@example.com"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddAthlete}
                  className="px-4 py-2 gradient-primary text-white rounded-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all shadow-lg"
                >
                  Salva
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setNewAthlete({ name: '', email: '' });
                  }}
                  className="px-4 py-2 bg-white/70 text-gray-700 rounded-xl hover:bg-white/90 hover:shadow-md transition-all"
                >
                  Annulla
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-6 glass-card rounded-2xl p-4 shadow-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="glass-input w-full pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              placeholder="Cerca atleta per nome o email..."
            />
          </div>
          {searchQuery && (
            <div className="mt-2 text-sm text-gray-600">
              {filteredAthletes.length} {filteredAthletes.length === 1 ? 'atleta trovato' : 'atleti trovati'}
            </div>
          )}
        </div>

        {/* Athletes List */}
        <div className="space-y-4">
          {filteredAthletes.length === 0 ? (
            <div className="p-8 text-center text-gray-500 glass-card rounded-2xl shadow-lg">
              {searchQuery ? 'Nessun atleta trovato con questi criteri' : 'Nessun atleta disponibile'}
            </div>
          ) : (
            filteredAthletes.map((athlete) => (
              <div
                key={athlete.id}
                className="p-4 md:p-6 glass-card rounded-2xl hover:shadow-xl transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-2">{athlete.name}</h3>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Mail className="w-4 h-4 flex-shrink-0" />
                        <span className="break-all">{athlete.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4 flex-shrink-0" />
                        <span>Iscritto dal {new Date(athlete.joinedDate).toLocaleDateString('it-IT')}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveAthlete(athlete.id)}
                    className="p-2 text-red-600 hover:bg-red-50/70 rounded-xl transition-all self-start"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}