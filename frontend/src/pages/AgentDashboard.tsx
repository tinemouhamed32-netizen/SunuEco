import { useMemo, useState } from 'react';
import { CheckCircle2, MapPinned, Route, Truck } from 'lucide-react';
import { demoAgentMissions } from '../data/demoData';
import type { MissionItem, User } from '../types';
import ThemeToggle from '../components/ThemeToggle';

interface AgentDashboardProps {
  user: User;
}

const statusStyles: Record<string, string> = {
  assignee: 'bg-amber-100 text-amber-700',
  en_route: 'bg-sky-100 text-sky-700',
  en_intervention: 'bg-violet-100 text-violet-700',
  resolue: 'bg-emerald-100 text-emerald-700',
  en_attente: 'bg-slate-100 text-slate-700',
};

export default function AgentDashboard({ user }: AgentDashboardProps) {
  const [missions, setMissions] = useState<MissionItem[]>(demoAgentMissions);

  const stats = useMemo(() => ({
    total: missions.length,
    inProgress: missions.filter((mission) => mission.status !== 'resolue').length,
    resolved: missions.filter((mission) => mission.status === 'resolue').length,
  }), [missions]);

  const updateStatus = (missionId: string, nextStatus: 'assignee' | 'en_route' | 'en_intervention' | 'resolue') => {
    setMissions((current) => current.map((mission) => (mission.id === missionId ? { ...mission, status: nextStatus } : mission)));
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-amber-500">Agent de collecte</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Mes missions • {user.name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 hidden sm:inline">
            2 tournees actives
          </div>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        <StatCard icon={<Truck className="h-5 w-5 text-amber-500" />} label="Missions" value={stats.total} />
        <StatCard icon={<Route className="h-5 w-5 text-sky-500" />} label="En cours" value={stats.inProgress} />
        <StatCard icon={<CheckCircle2 className="h-5 w-5 text-emerald-500" />} label="Resolues" value={stats.resolved} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
          <div className="mb-4 flex items-center gap-2">
            <Route className="h-5 w-5 text-amber-500" />
            <h2 className="text-xl font-semibold text-slate-900">Mes missions</h2>
          </div>

          <div className="space-y-4">
            {missions.map((mission) => (
              <div key={mission.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
                  <div>
                    <h3 className="font-semibold text-slate-800">{mission.title}</h3>
                    <p className="text-sm text-slate-500">{mission.zone}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[mission.status] ?? 'bg-slate-100 text-slate-700'}`}>
                    {mission.status}
                  </span>
                </div>

                <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-3">
                  <div className="rounded-xl bg-white p-2 dark:bg-slate-800 dark:text-slate-100">
                    <span className="text-slate-500 dark:text-slate-300">Priorite</span>
                    <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">{mission.priority}/5</p>
                  </div>
                  <div className="rounded-xl bg-white p-2 dark:bg-slate-800 dark:text-slate-100">
                    <span className="text-slate-500 dark:text-slate-300">Points</span>
                    <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">{mission.route.length}</p>
                  </div>
                  <div className="rounded-xl bg-white p-2 dark:bg-slate-800 dark:text-slate-100">
                    <span className="text-slate-500 dark:text-slate-300">Distance</span>
                    <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">{(mission.priority * 0.6).toFixed(1)} km</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
                  <MapPinned className="h-4 w-4 text-amber-500" />
                  <span>{mission.route.map((point) => point.name).join(' → ')}</span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm text-slate-500">Temps estime: {mission.estimatedTime} min</span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => updateStatus(mission.id, 'en_route')}
                      className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-100"
                    >
                      Demarrer
                    </button>
                    <button
                      onClick={() => updateStatus(mission.id, 'en_intervention')}
                      className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700 transition hover:bg-violet-100"
                    >
                      En intervention
                    </button>
                    <button
                      onClick={() => updateStatus(mission.id, 'resolue')}
                      className="rounded-xl bg-emerald-500 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-emerald-400"
                    >
                      Resoudre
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
              Zone prioritaire: Medina – 4 points a visiter
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100">
            <p className="font-semibold text-slate-800">Retour citoyen</p>
            <p className="mt-2">✅ Signalement traite • Votre signalement #024 a ete resolu aujourd hui a 10h32.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        {icon}
      </div>
      <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
