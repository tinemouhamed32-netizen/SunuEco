import { useEffect, useState, type ReactNode } from 'react';
import { BarChart3, Gauge, MapPinned, Route, Users } from 'lucide-react';
import { api } from '../services/api';
import type { DashboardSummary, User } from '../types';

interface AdminDashboardProps {
  user: User;
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const [overview, setOverview] = useState<DashboardSummary | null>(null);
  const [route, setRoute] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const [overviewRes, routeRes] = await Promise.all([
        api.get('/dashboard/overview'),
        api.get('/routes/optimize'),
      ]);
      setOverview(overviewRes.data);
      setRoute(routeRes.data);
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-500">Administrateur</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Dashboard global</h1>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Connecté: {user.name}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={<BarChart3 className="h-5 w-5 text-emerald-600" />} label="Signalements" value={overview?.totalReports ?? 0} accent="emerald" />
        <StatCard icon={<Gauge className="h-5 w-5 text-sky-600" />} label="Résolus" value={overview?.resolvedReports ?? 0} accent="sky" />
        <StatCard icon={<Users className="h-5 w-5 text-amber-600" />} label="Missions actives" value={overview?.activeMissions ?? 0} accent="amber" />
        <StatCard icon={<Route className="h-5 w-5 text-violet-600" />} label="Priorité moyenne" value={overview?.avgPriority?.toFixed(1) ?? '0.0'} accent="violet" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <MapPinned className="h-5 w-5 text-emerald-500" />
            <h2 className="text-xl font-semibold text-slate-900">Zones prioritaires</h2>
          </div>

          <div className="space-y-3">
            {(overview?.zones ?? []).map((zone) => (
              <div key={zone.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-800">{zone.name}</p>
                  <span className="text-sm font-medium text-emerald-700">Score {zone.score}</span>
                </div>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${zone.score}%` }} />
                </div>
                <p className="mt-2 text-sm text-slate-500">Volume estimé: {zone.wasteVolume} kg</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Route className="h-5 w-5 text-emerald-500" />
            <h2 className="text-xl font-semibold text-slate-900">Tournée optimisée</h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">Route n° {route?.routeId ?? 'rt-2026-08'}</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">{route?.totalDistanceKm ?? 18.4} km</p>
            <p className="text-sm text-slate-500">Temps estimé: {route?.estimatedDurationMin ?? 96} min</p>
          </div>

          <div className="mt-4 space-y-3">
            {(route?.optimizedStops ?? []).map((stop: any, index: number) => (
              <div key={`${stop.name}-${index}`} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
                <div>
                  <p className="font-medium text-slate-800">{stop.name}</p>
                  <p className="text-xs text-slate-500">Priorité {stop.priority}</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700"># {index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: number | string;
  accent: 'emerald' | 'sky' | 'amber' | 'violet';
}) {
  const accentMap = {
    emerald: 'border-emerald-200 bg-emerald-50',
    sky: 'border-sky-200 bg-sky-50',
    amber: 'border-amber-200 bg-amber-50',
    violet: 'border-violet-200 bg-violet-50',
  };

  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${accentMap[accent]}`}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        {icon}
      </div>
      <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
