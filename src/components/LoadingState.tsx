// ============================================================
// COMPOSANT — État de chargement
// ============================================================
// Affiché pendant que le "modèle ML" traite la prédiction.
// En production réelle, c'est le temps de réponse de l'API.
// ============================================================

const steps = [
  { label: 'Prétraitement des données', desc: 'Encodage one-hot des variables catégorielles...' },
  { label: 'Normalisation des features', desc: 'StandardScaler appliqué sur X_input...' },
  { label: 'Inférence du modèle', desc: 'model.predict(X_processed) en cours...' },
  { label: 'Post-traitement', desc: 'Calcul des intervalles de confiance...' },
];

export default function LoadingState() {
  return (
    <div className="rounded-2xl border border-white/5 bg-slate-800/30 p-8 backdrop-blur-sm">
      {/* Spinner central */}
      <div className="mb-8 flex flex-col items-center gap-4">
        <div className="relative h-20 w-20">
          {/* Anneaux animés */}
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-violet-500" style={{ animationDuration: '1s' }} />
          <div className="absolute inset-2 animate-spin rounded-full border-2 border-transparent border-t-cyan-500" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />
          <div className="absolute inset-4 animate-spin rounded-full border-2 border-transparent border-t-emerald-500" style={{ animationDuration: '2s' }} />
          {/* Icône centrale */}
          <div className="absolute inset-6 flex items-center justify-center rounded-full bg-slate-800">
            <span className="text-lg">🤖</span>
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-base font-semibold text-white">Modèle ML en cours d&apos;exécution</h3>
          <p className="text-sm text-slate-400">Analyse de votre profil professionnel...</p>
        </div>
      </div>

      {/* Étapes de traitement */}
      <div className="space-y-3">
        {steps.map((step, i) => (
          <div
            key={step.label}
            className="flex items-start gap-3 opacity-0"
            style={{
              animation: `fadeIn 0.5s ease forwards ${i * 0.5}s`
            }}
          >
            <div className="relative mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center">
              <div
                className="h-4 w-4 animate-spin rounded-full border-2 border-transparent border-t-violet-400"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            </div>
            <div>
              <div className="text-sm font-medium text-slate-300">{step.label}</div>
              <div className="text-xs text-slate-500 font-mono">{step.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Barre de progression globale */}
      <div className="mt-6">
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
            style={{
              animation: 'progress 2s ease-in-out forwards',
              width: '0%',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes progress {
          from { width: 0%; }
          to { width: 95%; }
        }
      `}</style>
    </div>
  );
}
