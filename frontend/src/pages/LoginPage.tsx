import { useState } from 'react';
import { ArrowRight, BarChart3, CheckCircle2, MapPinned, ShieldCheck, Sparkles, Trash2, Users } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

const demoAccounts = [
  { email: 'citizen@sunu.eco', password: '123456', role: 'Citoyen' },
  { email: 'agent@sunu.eco', password: '123456', role: 'Agent' },
  { email: 'admin@sunu.eco', password: '123456', role: 'Admin' },
];

const pillars = [
  { title: 'Signalement citoyen', text: 'Un parcours rapide pour creer un signalement avec photo, geolocalisation et description.' },
  { title: 'Intelligence et priorisation', text: 'Le moteur SUNU AI classe les anomalies selon gravite, volume et densite.' },
  { title: 'Optimisation des interventions', text: 'Des tournees recommandees avec priorite, distance et vehicules disponibles.' },
  { title: 'Pilotage par les donnees', text: 'Un centre de controle pour suivre les performances et l impact territorial.' },
];

const problems = [
  'Depots sauvages persistants et non suivis',
  'Manque de donnees precises et en temps reel',
  'Collectes inefficaces et tournees mal planifiees',
  'Ressources limitees et interventions tardives',
];

const impactStats = [
  { value: '128', label: 'signalements suivis' },
  { value: '81%', label: 'taux de resolution' },
  { value: '18.4 km', label: 'distance optimisee' },
  { value: '16', label: 'missions actives' },
];

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('citizen@sunu.eco');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    await onLogin(email, password);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/30">
            <Trash2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900 dark:text-white">SUNU ECO</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">GovTech / CleanTech</p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          <a href="#probleme" className="text-slate-700 dark:text-slate-300 transition hover:text-emerald-700">Le probleme</a>
          <a href="#solution" className="text-slate-700 dark:text-slate-300 transition hover:text-emerald-700">Solution</a>
          <a href="#impact" className="text-slate-700 dark:text-slate-300 transition hover:text-emerald-700">Impact</a>
          <a href="#business" className="text-slate-700 dark:text-slate-300 transition hover:text-emerald-700">Business model</a>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {/* Theme toggle placed in header for quick access - visible on all sizes */}
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-16 pt-4 lg:px-12">
        <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
              <Sparkles className="h-4 w-4" />
              SUNU AI • Priorisation intelligente • Collecte optimisee
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-tight text-slate-900 dark:text-white md:text-6xl">
              Des quartiers plus propres grace a l intelligence collective.
            </h1>

            <p className="mt-5 max-w-xl text-lg text-slate-300">
              SUNU ECO transforme les signalements citoyens en interventions de collecte intelligentes, priorisees et optimisees.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#demo" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400">
                Signaler un probleme
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#solution" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-white px-5 py-3 font-semibold text-slate-900 transition hover:border-emerald-400/50 hover:text-emerald-700 dark:bg-slate-900 dark:text-white">
                Decouvrir la solution
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Signaler', 'Analyser', 'Prioriser', 'Intervenir', 'Resoudre'].map((item, index) => (
                <div key={item} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-semibold text-emerald-300">
                    {index + 1}
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div id="demo" className="rounded-3xl border border-white/10 bg-white p-7 shadow-2xl dark:bg-slate-900/90 dark:shadow-emerald-950/20">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Connexion</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Acces demonstration</h2>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-1 block text-sm text-slate-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="nom@exemple.com"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-slate-300">Mot de passe</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-400 dark:bg-slate-800 dark:text-slate-100"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? 'Connexion...' : 'Se connecter'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Comptes de demonstration</p>
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(account.password);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-white px-3 py-2 text-left text-sm text-slate-700 hover:border-emerald-500/50 dark:bg-slate-800 dark:text-slate-100"
                >
                  <span>{account.role}</span>
                  <span className="text-slate-400">{account.email}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="probleme" className="mt-20 rounded-3xl border border-slate-200 bg-white p-8 dark:bg-slate-900 dark:border-slate-700">
          <div className="mb-8 flex items-center gap-3">
            <Trash2 className="h-5 w-5 text-emerald-400" />
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Le probleme</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {problems.map((problem) => (
              <div key={problem} className="rounded-2xl border border-slate-700 bg-slate-950/80 p-5 text-slate-200">
                <div className="mb-3 h-2 w-12 rounded-full bg-emerald-500" />
                <p>{problem}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="solution" className="mt-20">
          <div className="mb-8 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Solution</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Une nouvelle facon de gerer la propreté urbaine</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-lg dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{pillar.title}</h3>
              <p className="mt-3 text-slate-500 dark:text-slate-300">{pillar.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="impact" className="mt-20 rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-slate-900 to-slate-950 p-8">
          <div className="mb-8 flex items-center gap-3">
            <BarChart3 className="h-5 w-5 text-emerald-400" />
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Mesurer l impact, quartier par quartier</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {impactStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-3xl font-bold text-emerald-300">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-dashed border-emerald-400/40 bg-slate-950/60 p-4 text-sm text-emerald-200">
            Donnees de demonstration — indicateurs illustratifs pour presentation de hackathon.
          </div>
        </section>

        <section id="business" className="mt-20 rounded-3xl border border-slate-200 bg-white p-8 dark:bg-slate-900 dark:border-slate-700">
          <div className="mb-6 flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Modele B2G / B2B</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
              <Users className="mb-3 h-5 w-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Citoyens</h3>
              <p className="mt-2 text-slate-300">Utilisation gratuite pour signaler et suivre les problemes de leur quartier.</p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
              <MapPinned className="mb-3 h-5 w-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Collectivites</h3>
              <p className="mt-2 text-slate-300">Abonnement SaaS avec tableau de bord, recommandations et pilotage territorial.</p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-950 p-5">
              <CheckCircle2 className="mb-3 h-5 w-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Entreprises de collecte</h3>
              <p className="mt-2 text-slate-300">Licence professionnelle pour optimiser les tournees et coordonner les interventions.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
