import { useState } from 'react';
import { AlertTriangle, Camera, CheckCircle2, MapPin, Send, Sparkles } from 'lucide-react';
import { demoReports, demoZones } from '../data/demoData';
import { type User } from '../types';
import ThemeToggle from '../components/ThemeToggle';

interface CitizenDashboardProps {
  user: User;
  onReportSuccess?: (reportId: string) => void;
}

const wasteOptions = ['Dechets menagers', 'Plastique', 'Verre', 'Metal', 'Textile', 'Autre'];

export default function CitizenDashboard({ user, onReportSuccess }: CitizenDashboardProps) {
  const [form, setForm] = useState({
    title: 'Depot sauvage',
    description: 'Accumulation importante de dechets a proximite du marche central.',
    category: 'Dechets menagers',
    location: 'Médina, Dakar',
    photo: '',
    priority: 'Urgente',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (onReportSuccess) {
      onReportSuccess('SIG-024');
    }
  };

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-500">Citoyen</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Signaler un probleme</h1>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
            Bonjour, {user.name}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">Type de probleme</label>
              <input
                value={form.title}
                onChange={(event) => handleChange('title', event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
              <textarea
                rows={4}
                value={form.description}
                onChange={(event) => handleChange('description', event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Type de dechet</label>
              <select
                value={form.category}
                onChange={(event) => handleChange('category', event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400"
              >
                {wasteOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Priorite estimee</label>
              <select
                value={form.priority}
                onChange={(event) => handleChange('priority', event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400"
              >
                <option value="Faible">Faible</option>
                <option value="Moyenne">Moyenne</option>
                <option value="Urgente">Urgente</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">Localisation</label>
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                <MapPin className="h-5 w-5 text-emerald-500" />
                <input
                  value={form.location}
                  onChange={(event) => handleChange('location', event.target.value)}
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">Photo</label>
              <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 text-slate-600 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-100">
                <Camera className="h-5 w-5 text-slate-500" />
                <span>Ajouter une photo du depot</span>
                <button type="button" className="ml-auto rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-900 dark:bg-slate-800 dark:text-slate-100">
                  Importer
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-end gap-3">
            <button type="button" className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600">
              Sauvegarder
            </button>
            <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
              <Send className="h-4 w-4" />
              Envoyer le signalement
            </button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 dark:border-emerald-700 dark:from-slate-700 dark:to-slate-800 dark:text-slate-100">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-emerald-600" />
              <h2 className="text-xl font-semibold text-slate-900">Analyse SUNU AI</h2>
            </div>

            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <div className="rounded-2xl bg-white/80 p-3">Type: Depot sauvage</div>
              <div className="rounded-2xl bg-white/80 p-3">Niveau estime: Important</div>
              <div className="rounded-2xl bg-white/80 p-3">Zone residentielle: Oui</div>
              <div className="rounded-2xl bg-white/80 p-3">Densite: Elevee</div>
              <div className="rounded-2xl bg-white/80 p-3 font-semibold text-emerald-700">Priorite: URGENTE</div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <h2 className="text-xl font-semibold text-slate-900">Historique</h2>
            </div>
            <div className="mt-4 space-y-3">
              {demoReports.slice(0, 3).map((report) => (
                <div key={report.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-slate-800">{report.title}</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">{report.status}</span>
                  </div>
                  <p className="mt-2">{report.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {submitted && (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
            <div>
              <p className="text-lg font-semibold text-emerald-900">✅ Signalement traite</p>
              <p className="mt-1 text-emerald-800">Votre signalement #024 a ete resolu. Intervention effectuee aujourd hui a 10h32.</p>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-3xl border border-slate-200 bg-slate-100 p-5 text-sm text-slate-600">
        <p className="font-medium text-slate-800">Carte des zones</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {demoZones.map((zone) => (
            <span key={zone.id} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">
              {zone.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
