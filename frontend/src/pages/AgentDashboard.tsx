import { useEffect, useState } from 'react';
import { CheckCircle2, MapPinned, Route, Truck } from 'lucide-react';
import { api } from '../services/api';
import type { MissionItem, User } from '../types';

interface AgentDashboardProps {
  user: User;
}

const statusStyles: Record<string, string> = {
  assigned: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-sky-100 text-sky-700',
  completed: 'bg-emerald-100 text-emerald-700',
};

export default function AgentDashboard({ user }: AgentDashboardProps) {
  const [missions, setMissions] = useState<MissionItem[]>([]);

  useEffect(() => {
    const fetchMissions = async () => {
      const response = await api.get('/collections/missions');
      setMissions(response.data);
    };
    fetchMissions();
  }, []);

  const updateStatus = async (missionId: string, status: string) => {
    await api.patch(`/collections/missions/${missionId}/status`, { status });
    setMissions((current) => current.map((mission) => (mission.id === missionId ? { ...mission, status } : mission)));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-500">Agent de collecte</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Mission de {user.name}</h1>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          02 tournées actives
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Missions</span>
            <Truck className="h-5 w-5 text-amber-500" />
          </div>
          <p className="mt-3 text-3xl font-bold">{missions.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">En cours</span>
            <Route className="h-5 w-5 text-sky-500" />
          </div>
          <p className="mt-3 text-3xl font-bold">{missions.filter((m) => m.status === 'in_progress').length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Terminé</span>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="mt-3 text-3xl font-bold">{missions.filter((m) => m.status === 'completed').length}</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Route className="h-5 w-5 text-amber-500" />
            <h2 className="text-xl font-semibold text-slate-900">Tournées assignées</h2>
          </div>

          <div className="space-y-4">
            {missions.map((mission) => (
              <div key={mission.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-800">{mission.title}</h3>
                    <p className="text-sm text-slate-500">{mission.zone}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[mission.status] ?? 'bg-slate-100 text-slate-700'}`}>
                    {mission.status}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
                  <MapPinned className="h-4 w-4 text-amber-500" />
                  <span>{mission.route.map((point) => point.name).join(' → ')}</span>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="text-sm text-slate-500">Temps estimé: {mission.estimatedTime} min</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus(mission.id, 'in_progress')}
                      className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-medium text-sky-700"
                    >
                      En cours
                    </button>
                    <button
                      onClick={() => updateStatus(mission.id, 'completed')}
                      className="rounded-xl bg-emerald-500 px-3 py-2 text-sm font-medium text-slate-950"
                    >
                      Terminé
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <MapPinned className="h-5 w-5 text-amber-500" />
            <h2 className="text-xl font-semibold text-slate-900">Carte de mission</h2>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-emerald-100 via-lime-50 to-sky-100">
            <div className="absolute left-10 top-12 h-4 w-4 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/40" />
            <div className="absolute left-24 top-20 h-4 w-4 rounded-full bg-amber-500 shadow-lg shadow-amber-500/40" />
            <div className="absolute right-14 top-16 h-4 w-4 rounded-full bg-sky-500 shadow-lg shadow-sky-500/40" />
            <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-emerald-400/80" />
            <div className="absolute inset-x-4 bottom-5 rounded-2xl border border-white/70 bg-white/60 p-3 text-sm text-slate-700 backdrop-blur-sm">
              Zone prioritaire: Plateau – 4 points à visiter
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
