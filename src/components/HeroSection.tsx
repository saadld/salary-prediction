// ============================================================
// COMPOSANT — Hero Section
// ============================================================
// Section d'accroche principale. Affiche le titre, la
// description et les statistiques clés de l'application.
// ============================================================

import { TrendingUp, Database, Zap, Globe } from 'lucide-react';

const stats = [
  { icon: Database, label: 'Données d\'entraînement', value: '500K+', color: 'text-violet-400' },
  { icon: TrendingUp, label: 'Précision du modèle', value: '92%', color: 'text-cyan-400' },
  { icon: Globe, label: 'Pays couverts', value: '30+', color: 'text-emerald-400' },
  { icon: Zap, label: 'Postes analysés', value: '20+', color: 'text-amber-400' },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      {/* ── Fond décoratif ── */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet-600/20 via-cyan-600/20 to-emerald-600/20 blur-3xl" />
        <div className="absolute right-0 top-1/2 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute left-0 bottom-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-violet-400" />
            <span className="text-sm font-medium text-violet-300">
              Propulsé par un modèle de régression scikit-learn
            </span>
          </div>

          {/* Titre principal */}
          <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Estimez votre{' '}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              salaire idéal
            </span>
            <br />
            grâce à l&apos;IA
          </h1>

          {/* Sous-titre */}
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-400">
            Notre modèle de machine learning analyse{' '}
            <strong className="text-slate-200">votre expérience</strong>,{' '}
            <strong className="text-slate-200">votre poste</strong>,{' '}
            <strong className="text-slate-200">votre localisation</strong> et bien plus
            pour vous fournir une estimation précise et personnalisée.
          </p>

          {/* ── Stats ── */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/5 bg-white/5 p-4 backdrop-blur-sm"
              >
                <stat.icon className={`mx-auto mb-2 h-5 w-5 ${stat.color}`} />
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
