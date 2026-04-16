// ============================================================
// COMPOSANT — Diagramme d'Architecture
// ============================================================
// Explique visuellement l'architecture du projet complet :
// Frontend → API → Modèle ML
// Idéal pour un portfolio professionnel.
// ============================================================

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const layers = [
  {
    id: 'frontend',
    color: 'from-violet-500/20 to-violet-500/5',
    border: 'border-violet-500/30',
    badge: 'bg-violet-500/20 text-violet-300',
    title: '🎨 Frontend — React + TypeScript',
    tag: 'Vite · Tailwind CSS',
    items: [
      { icon: '📝', text: 'Formulaire multi-étapes avec validation' },
      { icon: '📊', text: 'Visualisation des résultats (Recharts)' },
      { icon: '🔄', text: 'Gestion d\'état React (useState, useEffect)' },
      { icon: '🌐', text: 'Appel API : fetch("POST /predict", { body: JSON })' },
    ],
  },
  {
    id: 'arrow1',
    isArrow: true,
    label: 'HTTP POST /predict — { experience, jobTitle, education, location }',
  },
  {
    id: 'backend',
    color: 'from-cyan-500/20 to-cyan-500/5',
    border: 'border-cyan-500/30',
    badge: 'bg-cyan-500/20 text-cyan-300',
    title: '⚡ Backend — FastAPI (Python)',
    tag: 'Uvicorn · Pydantic',
    items: [
      { icon: '🔀', text: 'Routing : POST /predict + GET /health' },
      { icon: '✅', text: 'Validation Pydantic des données entrantes' },
      { icon: '🌍', text: 'CORS activé pour le frontend' },
      { icon: '📦', text: 'Chargement du modèle .pkl (joblib.load)' },
    ],
  },
  {
    id: 'arrow2',
    isArrow: true,
    label: 'model.predict(X_encoded) → predicted_salary',
  },
  {
    id: 'ml',
    color: 'from-emerald-500/20 to-emerald-500/5',
    border: 'border-emerald-500/30',
    badge: 'bg-emerald-500/20 text-emerald-300',
    title: '🤖 Modèle ML — scikit-learn (Python)',
    tag: 'LinearRegression · joblib',
    items: [
      { icon: '📊', text: 'Dataset : 500K+ offres d\'emploi mondiales' },
      { icon: '🔢', text: 'Encodage : OneHotEncoder + StandardScaler' },
      { icon: '📈', text: 'Modèle : LinearRegression (R² = 0.87)' },
      { icon: '💾', text: 'Sauvegarde : joblib.dump(model, "model.pkl")' },
    ],
  },
];

export default function ArchitectureDiagram() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="group mb-6 flex w-full items-center justify-between"
        >
          <div className="text-left">
            <h2 className="text-xl font-bold text-white">
              🏗️ Architecture du projet
            </h2>
            <p className="text-sm text-slate-400">
              Structure complète Frontend → Backend → ML Model
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-400 transition-all group-hover:border-white/20 group-hover:text-slate-300">
            {expanded ? 'Réduire' : 'Voir l\'architecture'}
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </div>
        </button>

        {expanded && (
          <div className="animate-in fade-in slide-in-from-top-2 space-y-3 duration-300">
            {layers.map((layer) => {
              if ('isArrow' in layer) {
                return (
                  <div key={layer.id} className="flex flex-col items-center gap-1 py-1">
                    <div className="text-slate-500">▼</div>
                    <div className="rounded-full bg-slate-800 px-4 py-1 text-xs font-mono text-slate-500">
                      {layer.label}
                    </div>
                    <div className="text-slate-500">▼</div>
                  </div>
                );
              }
              return (
                <div
                  key={layer.id}
                  className={`rounded-2xl border bg-gradient-to-br ${layer.color} ${layer.border} p-5`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-semibold text-white">{layer.title}</h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${layer.badge}`}>
                      {layer.tag}
                    </span>
                  </div>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {layer.items?.map((item) => (
                      <li key={item.text} className="flex items-start gap-2 text-sm text-slate-400">
                        <span>{item.icon}</span>
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}

            {/* Structure des dossiers */}
            <div className="mt-4 rounded-2xl border border-white/5 bg-slate-900/80 p-5">
              <h4 className="mb-3 text-sm font-semibold text-slate-300">📁 Structure du projet</h4>
              <pre className="overflow-x-auto text-xs leading-relaxed text-slate-400">
{`salary-predictor/
├── 📂 frontend/          ← React + TypeScript (ce projet)
│   ├── src/
│   │   ├── components/   ← Composants UI
│   │   ├── services/     ← Logique métier / appels API
│   │   ├── types/        ← Types TypeScript
│   │   └── data/         ← Données statiques
│   └── package.json
│
├── 📂 backend/           ← FastAPI (Python)
│   ├── main.py           ← Serveur API + routes
│   ├── models.py         ← Schémas Pydantic
│   ├── predictor.py      ← Chargement du modèle .pkl
│   └── requirements.txt
│
└── 📂 ml-model/          ← Machine Learning (Python)
    ├── train.py          ← Script d'entraînement
    ├── dataset.csv       ← Données d'entraînement
    ├── model.pkl         ← Modèle sauvegardé (joblib)
    └── evaluate.py       ← Évaluation du modèle`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
