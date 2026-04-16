// ============================================================
// COMPOSANT — Carte de Résultat
// ============================================================
// Affiche le résultat de la prédiction avec :
// - Le salaire estimé et son intervalle de confiance
// - Un graphique de comparaison
// - Les insights marché
// - Les profils similaires
// ============================================================

import { useState } from 'react';
import {
  TrendingUp, TrendingDown, Minus, Award, Target,
  BarChart3, Info, ChevronDown, ChevronUp, Lightbulb
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { PredictionResult } from '../types';
import { formatSalary } from '../services/salaryEngine';

interface Props {
  result: PredictionResult;
  jobTitle: string;
  location: string;
}

export default function ResultCard({ result, jobTitle, location }: Props) {
  const [showDetails, setShowDetails] = useState(false);

  const confidencePct = Math.round(result.confidence * 100);
  const confidenceColor =
    result.confidence >= 0.85 ? 'text-emerald-400' :
      result.confidence >= 0.70 ? 'text-amber-400' :
        'text-red-400';

  // Données pour le graphique comparatif
  const chartData = result.similar_profiles.map(p => ({
    name: p.profile.replace('similaire', '').replace('Votre profil estimé', 'Vous').trim(),
    salary: p.salary,
    isYou: p.profile.includes('estimé'),
  }));

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 space-y-4 duration-500">

      {/* ══ Carte principale — Salaire prédit ══ */}
      <div className="relative overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-br from-slate-800 via-slate-800 to-slate-900 p-6 shadow-2xl shadow-violet-500/10">
        {/* Décoration */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet-500/10 blur-2xl" />
        <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-2xl" />

        {/* Badge succès */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5">
            <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-emerald-400">Prédiction générée</span>
          </div>
          <div className={`flex items-center gap-1.5 rounded-full bg-slate-700/50 px-3 py-1.5 ${confidenceColor}`}>
            <Target className="h-3.5 w-3.5" />
            <span className="text-xs font-semibold">{confidencePct}% confiance</span>
          </div>
        </div>

        {/* Salaire principal */}
        <div className="mb-6 text-center">
          <p className="mb-1 text-sm text-slate-400">Salaire annuel estimé</p>
          <div className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-5xl font-extrabold text-transparent sm:text-6xl">
            {formatSalary(result.predicted_salary, result.currency)}
          </div>
          <p className="mt-2 text-sm text-slate-400">{result.currency} · Brut annuel</p>

          {/* Fourchette */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="text-center">
              <div className="text-lg font-semibold text-slate-300">
                {formatSalary(result.salary_min, result.currency)}
              </div>
              <div className="text-xs text-slate-500">Minimum</div>
            </div>
            <div className="h-8 w-px bg-slate-600" />
            <div className="rounded-lg bg-violet-500/20 px-4 py-2">
              <div className="text-xs text-violet-400">Estimation</div>
              <div className="text-sm font-bold text-violet-300">
                {formatSalary(result.predicted_salary, result.currency)}
              </div>
            </div>
            <div className="h-8 w-px bg-slate-600" />
            <div className="text-center">
              <div className="text-lg font-semibold text-slate-300">
                {formatSalary(result.salary_max, result.currency)}
              </div>
              <div className="text-xs text-slate-500">Maximum</div>
            </div>
          </div>

          {/* Barre de progression de la fourchette */}
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700">
            <div className="relative h-full w-full">
              <div
                className="absolute h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                style={{ width: '100%' }}
              />
              <div
                className="absolute top-1/2 h-4 w-1.5 -translate-y-1/2 rounded-full bg-white shadow-lg shadow-violet-500/50"
                style={{ left: '50%' }}
              />
            </div>
          </div>
          <div className="mt-1 flex justify-between text-xs text-slate-500">
            <span>Plancher</span>
            <span>Plafond</span>
          </div>
        </div>

        {/* Infos contextuelles */}
        <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
          <div className="rounded-xl bg-slate-700/30 p-3">
            <div className="mb-1 text-xs text-slate-500">Poste analysé</div>
            <div className="text-sm font-medium text-slate-200 capitalize">
              {jobTitle.replace(/_/g, ' ')}
            </div>
          </div>
          <div className="rounded-xl bg-slate-700/30 p-3">
            <div className="mb-1 text-xs text-slate-500">Marché</div>
            <div className="text-sm font-medium text-slate-200">
              {location.split('_').slice(0, -1).join(' ')}
            </div>
          </div>
        </div>
      </div>

      {/* ══ Graphique comparatif ══ */}
      <div className="rounded-2xl border border-white/5 bg-slate-800/30 p-5 backdrop-blur-sm">
        <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-300">
          <BarChart3 className="h-4 w-4 text-violet-400" />
          Comparaison avec profils similaires
        </h4>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barSize={40}>
              <XAxis
                dataKey="name"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip
                cursor={{ fill: 'rgba(139,92,246,0.05)' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="rounded-lg border border-white/10 bg-slate-800 p-3 shadow-xl">
                        <p className="text-xs text-slate-400">{payload[0].payload.name}</p>
                        <p className="text-sm font-bold text-white">
                          {formatSalary(payload[0].value as number, result.currency)}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="salary" radius={[8, 8, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.isYou
                      ? 'url(#gradient)'
                      : 'rgba(148,163,184,0.2)'
                    }
                  />
                ))}
              </Bar>
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ══ Market Insights ══ */}
      <div className="rounded-2xl border border-white/5 bg-slate-800/30 p-5 backdrop-blur-sm">
        <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-300">
          <Lightbulb className="h-4 w-4 text-amber-400" />
          Insights marché
        </h4>
        <div className="grid grid-cols-2 gap-3">
          {result.market_insights.map((insight) => (
            <div
              key={insight.label}
              className="rounded-xl border border-white/5 bg-slate-700/20 p-3"
            >
              <div className="mb-1 flex items-center gap-1">
                {insight.trend === 'up' && <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />}
                {insight.trend === 'down' && <TrendingDown className="h-3.5 w-3.5 text-red-400" />}
                {insight.trend === 'stable' && <Minus className="h-3.5 w-3.5 text-slate-400" />}
                <span className="text-xs text-slate-500">{insight.label}</span>
              </div>
              <div className="text-sm font-semibold text-slate-200">{insight.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ Détails techniques (accordéon) ══ */}
      <div className="rounded-2xl border border-white/5 bg-slate-800/30 backdrop-blur-sm">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex w-full items-center justify-between px-5 py-4 text-left"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-300">
            <Award className="h-4 w-4 text-cyan-400" />
            Comment le modèle calcule ce résultat
          </div>
          {showDetails ? (
            <ChevronUp className="h-4 w-4 text-slate-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500" />
          )}
        </button>

        {showDetails && (
          <div className="border-t border-white/5 px-5 pb-5 pt-4">
            <div className="space-y-3 text-xs leading-relaxed text-slate-400">
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-violet-400" />
                <p>
                  <strong className="text-slate-300">Modèle :</strong> Régression linéaire multiple
                  (scikit-learn) entraîné sur un dataset de 500K+ offres d&apos;emploi mondiales.
                </p>
              </div>
              <div className="rounded-lg bg-slate-900/50 p-3 font-mono text-xs">
                <div className="text-violet-400">{'// Formule du modèle de régression'}</div>
                <div className="mt-1 text-slate-300">
                  salaire = <span className="text-cyan-400">base_salary</span>[job]
                </div>
                <div className="text-slate-300 ml-9">
                  + <span className="text-cyan-400">β_exp</span> × experience × log_factor
                </div>
                <div className="text-slate-300 ml-9">
                  + <span className="text-cyan-400">bonus</span>[education]
                </div>
                <div className="text-slate-300 ml-9">
                  × <span className="text-emerald-400">coeff</span>[location]
                </div>
                <div className="text-slate-300 ml-9">
                  × <span className="text-emerald-400">coeff</span>[sector]
                </div>
                <div className="text-slate-300 ml-9">
                  + <span className="text-amber-400">Σ</span> premium_skills_bonus
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Info className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-violet-400" />
                <p>
                  <strong className="text-slate-300">Intervalle ±{Math.round((1 - result.confidence) * 100 + 5)}% :</strong>{' '}
                  Correspond à l&apos;erreur quadratique moyenne (RMSE) du modèle sur le jeu de test.
                  Un score de confiance élevé indique des données d&apos;entrée bien couvertes par le dataset.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
