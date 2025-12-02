import { useState } from 'react';
import { User, Mail, Phone, FileText, Save } from 'lucide-react';
import { mockProfiles } from '../lib/mock-data';

interface ProfileSettingsProps {
  userId: string;
}

export function ProfileSettings({ userId }: ProfileSettingsProps) {
  const initialProfile = mockProfiles.find((p) => p.id === userId);
  const [profile, setProfile] = useState(
    initialProfile || {
      id: userId,
      name: '',
      email: '',
      role: 'athlete' as const,
      phone: '',
      bio: '',
    }
  );
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to a backend
    console.log('Saving profile:', profile);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-gray-900 mb-2">Profilo</h2>
          <p className="text-gray-600">Gestisci le tue informazioni personali</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {/* Role Badge */}
          <div className="mb-6">
            <span
              className={`px-4 py-2 rounded-full text-sm ${
                profile.role === 'coach'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-green-100 text-green-700'
              }`}
            >
              {profile.role === 'coach' ? 'Allenatore' : 'Atleta'}
            </span>
          </div>

          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <User className="w-4 h-4" />
                Nome Completo
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Il tuo nome"
              />
            </div>

            {/* Email */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="email@example.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <Phone className="w-4 h-4" />
                Telefono
              </label>
              <input
                type="tel"
                value={profile.phone || ''}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+39 333 1234567"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="flex items-center gap-2 text-gray-700 mb-2">
                <FileText className="w-4 h-4" />
                Bio
              </label>
              <textarea
                value={profile.bio || ''}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Parlaci di te..."
              />
            </div>

            {/* Save Button */}
            <div className="pt-4">
              <button
                onClick={handleSave}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-colors ${
                  isSaved
                    ? 'bg-green-600 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <Save className="w-4 h-4" />
                {isSaved ? 'Salvato!' : 'Salva Modifiche'}
              </button>
            </div>
          </div>
        </div>

        {/* Additional Info Card */}
        <div className="mt-6 p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="text-blue-900 mb-2">Informazioni Account</h3>
          <div className="space-y-2 text-blue-800">
            <p>ID Account: {profile.id}</p>
            <p>
              Tipo Account:{' '}
              {profile.role === 'coach' ? 'Allenatore Certificato' : 'Atleta'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
