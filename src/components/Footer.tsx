// ============================================================
// COMPOSANT — Footer
// ============================================================

import { Brain, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-900/50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-white">SalaryAI</span>
          </div>

          {/* Stack technique */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { label: 'React 19', color: 'bg-cyan-500/10 text-cyan-400' },
              { label: 'TypeScript', color: 'bg-blue-500/10 text-blue-400' },
              { label: 'Tailwind CSS', color: 'bg-teal-500/10 text-teal-400' },
              { label: 'FastAPI', color: 'bg-emerald-500/10 text-emerald-400' },
              { label: 'scikit-learn', color: 'bg-amber-500/10 text-amber-400' },
              { label: 'Python', color: 'bg-blue-500/10 text-blue-400' },
            ].map((tech) => (
              <span key={tech.label} className={['rounded-full px-2.5 py-1 text-xs font-medium', tech.color].join(' ')}>
                {tech.label}
              </span>
            ))}
          </div>

          {/* Credits */}
          <p className="flex items-center gap-1.5 text-sm text-slate-500">
            Fait avec <Heart className="h-3.5 w-3.5 text-red-400" /> pour le portfolio
          </p>
        </div>

        {/* Description pédagogique */}
        <div className="mt-8 rounded-xl border border-white/5 bg-white/[0.02] p-5">
          <h3 className="mb-3 text-sm font-semibold text-slate-300">
            🎓 Objectifs pédagogiques de ce projet
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: '🤖',
                title: 'Machine Learning',
                desc: 'Comprendre la régression linéaire, le prétraitement (OneHotEncoder, StandardScaler) et l\'évaluation de modèle (R², RMSE).',
              },
              {
                icon: '⚡',
                title: 'API REST avec FastAPI',
                desc: 'Créer une API Python robuste avec validation Pydantic, gestion CORS, chargement de modèle .pkl et documentation Swagger auto.',
              },
              {
                icon: '🎨',
                title: 'Frontend React / TypeScript',
                desc: 'Architecture en composants, typage strict, appels API, gestion d\'état et visualisation de données avec Recharts.',
              },
            ].map((obj) => (
              <div key={obj.title} className="flex gap-3">
                <span className="text-xl">{obj.icon}</span>
                <div>
                  <div className="mb-1 text-sm font-medium text-slate-300">{obj.title}</div>
                  <div className="text-xs leading-relaxed text-slate-500">{obj.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-600">
          SalaryAI — Projet éducatif Full-Stack + ML · Les prédictions sont des estimations basées sur des données synthétiques
        </p>
      </div>
    </footer>
  );
}
