import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock3, MapPin, PlusCircle, Trash2 } from 'lucide-react';
import { api } from '../services/api';
import type { ReportItem, User } from '../types';

interface CitizenDashboardProps {
  user: User;
}

const statusClasses: Record<string, string> = {
  submitted: 'bg-amber-100 text-amber-800',
  in_review: 'bg-sky-100 text-sky-800',
  accepted: 'bg-indigo-100 text-indigo-800',
  in_progress: 'bg-emerald-100 text-emerald-800',
  resolved: 'bg-slate-100 text-slate-800',
};

export default function CitizenDashboard({ user }: CitizenDashboardProps) {
  const [reports, setReports] = useState<ReportItem[]>([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Municipal waste',
    location: 'Dakar Plateau',
    latitude: 14.6937,
    longitude: -17.4441,
    priority: 3,
  });

  useEffect(() => {
    const fetchReports = async () => {
      const response = await api.get('/reports/my', { params: { citizenId: user.id } });
      setReports(response.data);
    };
    fetchReports();
  }, []);

  const totalPriority = useMemo(
    () => reports.reduce((sum, report) => sum + report.priority, 0),
    [reports],
  );

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      citizenId: user.id,
      title: form.title,
      description: form.description,
      category: form.category,
      location: form.location,
      latitude: form.latitude,
      longitude: form.longitude,
      priority: form.priority,
    };

    const response = await api.post('/reports', payload);
    setReports((current) => [response.data, ...current]);
    setForm({
      title: '',
      description: '',
      category: 'Municipal waste',
      location: 'Dakar Plateau',
      latitude: 14.6937,
      longitude: -17.4441,
      priority: 3,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-500">Citoyen</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Bonjour {user.name}</h1>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Priorité moyenne: {reports.length ? (totalPriority / reports.length).toFixed(1) : '0.0'}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Signalements</span>
            <Trash2 className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="mt-3 text-3xl font-bold">{reports.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">En cours</span>
            <Clock3 className="h-5 w-5 text-amber-500" />
          </div>
          <p className="mt-3 text-3xl font-bold">{reports.filter((item) => item.status !== 'resolved').length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Résolus</span>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="mt-3 text-3xl font-bold">{reports.filter((item) => item.status === 'resolved').length}</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-semibold text-slate-900">Nouveau signalement</h2>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <input
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                placeholder="Titre du signalement"
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400"
                required
              />
              <select
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400"
              >
                <option>Municipal waste</option>
                <option>Illegal dumping</option>
                <option>Driving blockage</option>
                <option>Recycling issue</option>
              </select>
            </div>

            <textarea
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="Décrivez le problème, sa gravité et son impact"
              className="min-h-28 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400"
              required
            />

            <div className="grid gap-4 md:grid-cols-3">
              <input
                value={form.location}
                onChange={(event) => setForm({ ...form, location: event.target.value })}
                placeholder="Localisation"
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400"
              />
              <input
                type="number"
                step="0.0001"
                value={form.latitude}
                onChange={(event) => setForm({ ...form, latitude: Number(event.target.value) })}
                placeholder="Latitude"
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400"
              />
              <input
                type="number"
                step="0.0001"
                value={form.longitude}
                onChange={(event) => setForm({ ...form, longitude: Number(event.target.value) })}
                placeholder="Longitude"
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-400"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <div className="w-full max-w-xs">
                <label className="mb-2 block text-sm text-slate-500">Niveau de priorité</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={form.priority}
                  onChange={(event) => setForm({ ...form, priority: Number(event.target.value) })}
                  className="w-full accent-emerald-500"
                />
              </div>

              <button type="submit" className="rounded-xl bg-emerald-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-emerald-400">
                Soumettre
              </button>
            </div>
          </form>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-semibold text-slate-900">Historique</h2>
          </div>

          <div className="space-y-3">
            {reports.map((report) => (
              <div key={report.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-slate-800">{report.title}</h3>
                    <p className="text-sm text-slate-500">{report.location}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClasses[report.status] ?? 'bg-slate-100 text-slate-700'}`}>
                    {report.status}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                  <span>Priority {report.priority}/5</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
