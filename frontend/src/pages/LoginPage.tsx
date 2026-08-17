import { useState } from 'react';
import { ArrowRight, ShieldCheck, Trash2, MapPinned } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<void>;
}

const demoAccounts = [
  { email: 'citizen@sunu.eco', password: '123456', role: 'Citoyen' },
  { email: 'agent@sunu.eco', password: '123456', role: 'Agent' },
  { email: 'admin@sunu.eco', password: '123456', role: 'Admin' },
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
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-10 px-6 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-12">
        <div className="flex flex-col justify-center">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">
            <Trash2 className="h-4 w-4" />
            SUNU ECO | Gestion intelligente des déchets
          </div>

          <h1 className="max-w-xl text-4xl font-bold leading-tight text-white md:text-6xl">
            Une ville plus propre, plus sûre et mieux gérée.
          </h1>

          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Plateforme de signalement citoyen, de collecte intelligente et d’optimisation des tournées pour les communes sénégalaises.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <MapPinned className="mb-2 h-7 w-7 text-emerald-400" />
              <p className="font-semibold">Cartographie</p>
              <p className="text-sm text-slate-300">Points chauds et zones prioritaires</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <Trash2 className="mb-2 h-7 w-7 text-emerald-400" />
              <p className="font-semibold">Collecte</p>
              <p className="text-sm text-slate-300">Missions et statut temps réel</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <ShieldCheck className="mb-2 h-7 w-7 text-emerald-400" />
              <p className="font-semibold">Sécurité</p>
              <p className="text-sm text-slate-300">Rôles, JWT et audit</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/90 p-7 shadow-2xl shadow-emerald-950/40">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Connexion</p>
              <h2 className="mt-2 text-3xl font-semibold text-white">Accès plateforme</h2>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="mb-1 block text-sm text-slate-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none ring-0 transition focus:border-emerald-400"
                  placeholder="nom@exemple.com"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-slate-300">Mot de passe</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none ring-0 transition focus:border-emerald-400"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? 'Connexion...' : 'Se connecter'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Comptes de démonstration</p>
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(account.password);
                  }}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-left text-sm text-slate-200 hover:border-emerald-500/50"
                >
                  <span>{account.role}</span>
                  <span className="text-slate-400">{account.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
