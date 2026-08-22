import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('sunu-theme');
      return (saved as 'light' | 'dark') ?? 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const appRoot = document.getElementById('root');

    const applyDark = () => {
      html.classList.add('dark');
      html.classList.remove('light');
      html.setAttribute('data-theme', 'dark');
      body.classList.add('dark');
      body.classList.remove('light');
      if (appRoot) {
        appRoot.classList.add('dark');
        appRoot.classList.remove('light');
      }
      // inline fallback
      html.style.color = '#f8fafc';
      html.style.backgroundColor = '#0f172a';
      body.style.background = 'linear-gradient(180deg, #0f172a 0%, #071024 100%)';
    };

    const applyLight = () => {
      html.classList.add('light');
      html.classList.remove('dark');
      html.setAttribute('data-theme', 'light');
      body.classList.add('light');
      body.classList.remove('dark');
      if (appRoot) {
        appRoot.classList.add('light');
        appRoot.classList.remove('dark');
      }
      html.style.color = '#0f172a';
      html.style.backgroundColor = '#f8fafc';
      body.style.background = 'linear-gradient(180deg, #f8fafc 0%, #ecfdf5 100%)';
    };

    if (theme === 'dark') {
      applyDark();
    } else {
      applyLight();
    }

    try {
      localStorage.setItem('sunu-theme', theme);
    } catch {}
  }, [theme]);

  return (
    <div className="inline-flex items-center rounded-full bg-transparent p-1">
      <button
        aria-pressed={theme === 'light'}
        aria-label="Mode clair"
        onClick={() => setTheme('light')}
        className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition ${
          theme === 'light'
            ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
            : 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200'
        }`}
      >
        <Sun className="h-4 w-4" />
        <span className="hidden sm:inline">Clair</span>
      </button>

      <button
        aria-pressed={theme === 'dark'}
        aria-label="Mode sombre"
        onClick={() => setTheme('dark')}
        className={`ml-1 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition ${
          theme === 'dark'
            ? 'bg-slate-800 text-slate-50 ring-1 ring-slate-700'
            : 'bg-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200'
        }`}
      >
        <Moon className="h-4 w-4" />
        <span className="hidden sm:inline">Sombre</span>
      </button>
    </div>
  );
}
