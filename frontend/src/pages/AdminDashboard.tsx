import { AlertTriangle, BarChart3, CalendarRange, MapPinned, Route, ShieldCheck, Truck } from 'lucide-react';
import { demoAdminKpis, demoRecommendations, demoRoutes, demoZones } from '../data/demoData';
import type { User } from '../types';
import ThemeToggle from '../components/ThemeToggle';

const issueSeries = [
  { name: 'Lun', signalements: 45, resolus: 30 },
  { name: 'Mar', signalements: 62, resolus: 36 },
  { name: 'Mer', signalements: 58, resolus: 41 },
  { name: 'Jeu', signalements: 80, resolus: 48 },
  { name: 'Ven', signalements: 65, resolus: 50 },
  { name: 'Sam', signalements: 72, resolus: 52 },
];

const teamPerformance = [
  { name: 'Awa', missions: 18 },
  { name: 'Moussa', missions: 15 },
  { name: 'Ndiaye', missions: 12 },
  { name: 'Saliou', missions: 10 },
];

interface AdminDashboardProps {
  user: User;
}

export default function AdminDashboard({ user }: AdminDashboardProps) {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-500">Administration</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Centre de controle operationnel • {user.name}</h1>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700 hidden sm:inline">
            Donnees de demonstration • Mise a jour en temps reel
          </div>
        </div>
      </div>

      {/* KPI banner - cleaner, single row */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {demoAdminKpis.map((item) => (
          <div key={item.label} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">{item.icon}</div>
            <div>
              <div className="text-sm text-slate-500">{item.label}</div>
              <div className="mt-1 text-2xl font-bold text-slate-900">{item.value}</div>
              <div className="text-xs text-slate-500">{item.meta}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
          <div className="mb-5 flex items-center gap-3">
            <MapPinned className="h-5 w-5 text-emerald-500" />
            <h2 className="text-xl font-semibold text-slate-900">Zones critiques</h2>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {demoZones.map((zone) => {
              const tone = zone.priority === 'Critique' ? 'bg-red-100 text-red-700' : zone.priority === 'A surveiller' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700';
              const label = zone.priority === 'Critique' ? 'ELEVE' : zone.priority === 'A surveiller' ? 'SURVEILLER' : 'NORMAL';

              return (
                <div key={zone.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-800">{zone.name}</h3>
                    <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${tone}`}>{label}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{zone.reports} signalements • {zone.unresolved} non resolus</p>
                  <p className="mt-1 text-sm text-slate-600">Derniere collecte: {zone.lastCollection}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
          <div className="mb-5 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">SUNU AI • Recommandations</h2>
          </div>
          <div className="space-y-3">
            {demoRecommendations.map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-800">{item.zone}</p>
                  <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">Priorite {item.priority}/5</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                <p className="mt-2 text-sm text-slate-700"><strong>Action:</strong> {item.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
          <div className="mb-5 flex items-center gap-3">
            <Route className="h-5 w-5 text-sky-500" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Generer une tournee optimisee</h2>
          </div>

          <div className="space-y-3">
            {demoRoutes.map((route) => (
              <div key={route.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{route.name}</p>
                    <p className="text-sm text-slate-600">{route.points} points • {route.distance} km</p>
                  </div>
                  <span className="rounded-full bg-sky-100 px-2 py-1 text-xs font-semibold text-sky-700">{route.duration}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
                  {route.order.map((point) => (
                    <span key={point} className="rounded-full border border-slate-300 bg-white px-2 py-1">{point}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
          <div className="mb-5 flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-violet-500" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Impact SUNU ECO</h2>
          </div>

          <div className="space-y-4">
            {issueSeries.map((point) => (
              <div key={point.name}>
                <div className="mb-1 flex items-center justify-between text-xs text-slate-500 dark:text-slate-300">
                  <span>{point.name}</span>
                  <span>{point.signalements} signalements</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-3 rounded-full bg-emerald-500" style={{ width: `${Math.min(point.signalements * 1.2, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
          <div className="mb-5 flex items-center gap-3">
            <CalendarRange className="h-5 w-5 text-amber-500" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Evolution des signalements</h2>
          </div>
          <div className="space-y-3">
            {issueSeries.map((point) => (
              <div key={point.name} className="grid grid-cols-[48px_1fr_48px] items-center gap-3 text-sm text-slate-600">
                <span>{point.name}</span>
                <div className="h-2.5 rounded-full bg-slate-200">
                  <div className="h-2.5 rounded-full bg-emerald-500" style={{ width: `${Math.min(point.signalements, 100)}%` }} />
                </div>
                <span>{point.signalements}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
          <div className="mb-5 flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-500" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Performance des equipes</h2>
          </div>
          <div className="space-y-4">
            {teamPerformance.map((member) => (
              <div key={member.name}>
                <div className="mb-1 flex items-center justify-between text-sm text-slate-600">
                  <span>{member.name}</span>
                  <span>{member.missions} missions</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-200">
                  <div className="h-2.5 rounded-full bg-emerald-500" style={{ width: `${Math.min(member.missions * 5, 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Truck className="h-5 w-5 text-sky-500" />
          <h2 className="text-xl font-semibold text-slate-900">Performance territoriale</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {demoZones.map((zone) => (
            <div key={zone.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-800">{zone.name}</p>
              <p className="mt-2 text-sm text-slate-600">{zone.reports} signalements</p>
              <div className="mt-3 h-2.5 rounded-full bg-slate-200">
                <div className="h-2.5 rounded-full bg-emerald-500" style={{ width: `${Math.min(zone.reports * 3, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
