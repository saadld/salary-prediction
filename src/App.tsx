// ============================================================
// APP.TSX — Point d'entrée de l'application SalaryAI
// ============================================================
// Structure de la page :
//   1. Header        — Navigation + branding
//   2. HeroSection   — Accroche + statistiques
//   3. Main content  — Formulaire (gauche) + Résultats (droite)
//   4. Architecture  — Diagramme du projet complet
//   5. CodeDocs      — Code source ML + Backend + API
//   6. Footer        — Stack technique + objectifs pédagogiques
//
// Flux de données :
//   PredictionForm → predictSalary() → ResultCard
//   (En prod : PredictionForm → POST /predict → FastAPI → ResultCard)
// ============================================================

import { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PredictionForm from './components/PredictionForm';
import ResultCard from './components/ResultCard';
import LoadingState from './components/LoadingState';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import CodeDocs from './components/CodeDocs';
import Footer from './components/Footer';
import { PredictionForm as FormType, PredictionResult, PredictionStatus } from './types';
import { predictSalary } from './services/salaryEngine';

export default function App() {
  // ── État global de l'application ──────────────────────────
  const [status, setStatus] = useState<PredictionStatus>('idle');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [formData, setFormData] = useState<FormType | null>(null);
  const [error, setError] = useState<string | null>(null);

  // ── Gestionnaire de soumission du formulaire ──────────────
  const handlePrediction = async (data: FormType) => {
    setStatus('loading');
    setResult(null);
    setError(null);
    setFormData(data);

    try {
      // En production : remplacer par un appel fetch vers l'API FastAPI
      // const res = await fetch('/predict', { method: 'POST', body: JSON.stringify(data) });
      // const result = await res.json();

      const prediction = await predictSalary(data);
      setResult(prediction);
      setStatus('success');

      // Scroll vers les résultats (UX)
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({
          behavior: 'smooth', block: 'start'
        });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* ── Navigation ── */}
      <Header />

      {/* ── Hero Section ── */}
      <HeroSection />

      {/* ══ SECTION PRINCIPALE ══ */}
      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_440px]">

          {/* ─── Colonne gauche : Formulaire ─── */}
          <div>
            <div className="sticky top-24">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-white">
                  Analysez votre profil
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Remplissez les informations ci-dessous pour obtenir votre estimation
                </p>
              </div>
              <PredictionForm
                onSubmit={handlePrediction}
                isLoading={status === 'loading'}
                apiMode={result?.source ?? null}
              />
            </div>
          </div>

          {/* ─── Colonne droite : Résultats ─── */}
          <div id="results">
            {/* État initial */}
            {status === 'idle' && (
              <div className="sticky top-24 flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">
                <div className="mb-4 text-5xl">🤖</div>
                <h3 className="mb-2 text-lg font-semibold text-white">
                  Votre prédiction apparaîtra ici
                </h3>
                <p className="max-w-xs text-sm text-slate-500">
                  Remplissez le formulaire et cliquez sur{' '}
                  <strong className="text-slate-300">"Prédire mon salaire"</strong>{' '}
                  pour obtenir une estimation personnalisée.
                </p>

                {/* Indicateur des étapes */}
                <div className="mt-8 w-full max-w-xs space-y-3 text-left">
                  {[
                    { icon: '📝', step: 'Saisir votre expérience et poste', done: false },
                    { icon: '📍', step: 'Choisir votre localisation', done: false },
                    { icon: '💡', step: 'Sélectionner vos compétences', done: false },
                    { icon: '🎯', step: 'Obtenir votre estimation ML', done: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-slate-800 text-sm">
                        {item.icon}
                      </div>
                      <span className="text-xs text-slate-500">{item.step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* État de chargement */}
            {status === 'loading' && (
              <div className="sticky top-24">
                <LoadingState />
              </div>
            )}

            {/* État d'erreur */}
            {status === 'error' && (
              <div className="sticky top-24 rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-center">
                <div className="mb-3 text-4xl">❌</div>
                <h3 className="mb-2 font-semibold text-red-400">Erreur de prédiction</h3>
                <p className="text-sm text-slate-400">{error}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-4 rounded-lg bg-red-500/20 px-4 py-2 text-sm text-red-400 hover:bg-red-500/30 transition-colors"
                >
                  Réessayer
                </button>
              </div>
            )}

            {/* État succès */}
            {status === 'success' && result && formData && (
              <div className="sticky top-24">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white">Résultats ML</h2>
                  <button
                    onClick={() => { setStatus('idle'); setResult(null); }}
                    className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-slate-400 hover:bg-white/10 hover:text-slate-300 transition-all"
                  >
                    ← Nouvelle prédiction
                  </button>
                </div>
                <ResultCard
                  result={result}
                  jobTitle={formData.jobTitle}
                  location={formData.location}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ── Architecture du projet ── */}
      <div className="border-t border-white/5">
        <ArchitectureDiagram />
      </div>

      {/* ── Code source ── */}
      <div className="border-t border-white/5 bg-slate-950/50">
        <CodeDocs />
      </div>

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
}
