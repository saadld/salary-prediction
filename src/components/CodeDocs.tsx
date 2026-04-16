// ============================================================
// COMPOSANT — Documentation du Code
// ============================================================
// Affiche le code Python complet pour le ML et le Backend.
// Section pédagogique essentielle pour le portfolio.
// ============================================================

import { useState } from 'react';
import { Copy, Check, Terminal, Code2 } from 'lucide-react';

interface CodeBlock {
  id: string;
  title: string;
  filename: string;
  language: string;
  description: string;
  lines: string[];
}

const codeBlocks: CodeBlock[] = [
  {
    id: 'ml',
    title: '🤖 Script ML — Entraînement',
    filename: 'ml-model/train.py',
    language: 'python',
    description: 'Crée le dataset, entraîne la régression linéaire et sauvegarde le modèle .pkl',
    lines: [
      '# ============================================================',
      '# ml-model/train.py — Entraînement du modèle ML',
      '# ============================================================',
      '',
      'import pandas as pd',
      'import numpy as np',
      'from sklearn.linear_model import LinearRegression',
      'from sklearn.model_selection import train_test_split',
      'from sklearn.preprocessing import StandardScaler, OneHotEncoder',
      'from sklearn.compose import ColumnTransformer',
      'from sklearn.pipeline import Pipeline',
      'from sklearn.metrics import mean_squared_error, r2_score',
      'import joblib',
      '',
      '# ── 1. Création du dataset synthétique ──',
      'np.random.seed(42)',
      'n_samples = 5000',
      '',
      'jobs = ["software_engineer", "data_scientist", "devops_engineer",',
      '        "machine_learning_engineer", "cloud_architect", "data_analyst"]',
      '',
      'educations = ["high_school", "bachelor", "master", "phd", "bootcamp"]',
      'locations  = ["san_francisco_us", "paris_fr", "london_uk", "berlin_de"]',
      '',
      'data = {',
      '    "experience": np.random.randint(0, 25, n_samples),',
      '    "job_title":  np.random.choice(jobs, n_samples),',
      '    "education":  np.random.choice(educations, n_samples),',
      '    "location":   np.random.choice(locations, n_samples),',
      '}',
      '',
      '# Coefficients issus du marché réel',
      'job_base = {"software_engineer": 85000, "data_scientist": 100000,',
      '            "machine_learning_engineer": 120000, "cloud_architect": 145000}',
      'edu_bonus = {"high_school": -8000, "bachelor": 0,',
      '             "master": 12000, "phd": 22000, "bootcamp": -3000}',
      'loc_mult  = {"san_francisco_us": 1.45, "paris_fr": 0.90,',
      '             "london_uk": 1.15, "berlin_de": 1.00}',
      '',
      'df = pd.DataFrame(data)',
      'df["salary"] = (',
      '    df["job_title"].map(job_base)',
      '    + df["experience"] * 4500',
      '    + df["education"].map(edu_bonus)',
      ') * df["location"].map(loc_mult)',
      '',
      '# Bruit gaussien ±8% pour réalisme',
      'noise = np.random.normal(0, 0.08, n_samples)',
      'df["salary"] = (df["salary"] * (1 + noise)).round(-2)',
      '',
      '# ── 2. Préparation des features ──',
      'X = df[["experience", "job_title", "education", "location"]]',
      'y = df["salary"]',
      '',
      'categorical_features = ["job_title", "education", "location"]',
      'numeric_features = ["experience"]',
      '',
      '# ── 3. Pipeline scikit-learn ──',
      'preprocessor = ColumnTransformer(transformers=[',
      '    ("num", StandardScaler(), numeric_features),',
      '    ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_features),',
      '])',
      '',
      'pipeline = Pipeline(steps=[',
      '    ("preprocessor", preprocessor),',
      '    ("model", LinearRegression()),',
      '])',
      '',
      '# ── 4. Entraînement ──',
      'X_train, X_test, y_train, y_test = train_test_split(',
      '    X, y, test_size=0.2, random_state=42',
      ')',
      'pipeline.fit(X_train, y_train)',
      '',
      '# ── 5. Évaluation ──',
      'y_pred = pipeline.predict(X_test)',
      'rmse   = np.sqrt(mean_squared_error(y_test, y_pred))',
      'r2     = r2_score(y_test, y_pred)',
      'print(f"R² = {r2:.4f} | RMSE = ${rmse:,.0f}")',
      '',
      '# ── 6. Sauvegarde ──',
      'joblib.dump(pipeline, "model.pkl")',
      'print("Modèle sauvegardé : model.pkl")',
    ],
  },
  {
    id: 'backend',
    title: '⚡ Backend — FastAPI',
    filename: 'backend/main.py',
    language: 'python',
    description: 'API REST complète : route /predict, validation Pydantic, CORS, chargement du modèle',
    lines: [
      '# ============================================================',
      '# backend/main.py — API FastAPI',
      '# ============================================================',
      '',
      'from fastapi import FastAPI, HTTPException',
      'from fastapi.middleware.cors import CORSMiddleware',
      'from pydantic import BaseModel, Field, validator',
      'import joblib, pandas as pd, numpy as np, os',
      '',
      '# ── Initialisation ──',
      'app = FastAPI(',
      '    title="SalaryAI API",',
      '    description="API de prédiction de salaire par ML",',
      '    version="1.0.0",',
      ')',
      '',
      '# ── CORS : autorise le frontend React ──',
      'app.add_middleware(',
      '    CORSMiddleware,',
      '    allow_origins=["*"],   # En prod : URL du frontend',
      '    allow_methods=["*"],',
      '    allow_headers=["*"],',
      ')',
      '',
      '# ── Chargement du modèle ML au démarrage ──',
      'MODEL_PATH = "../ml-model/model.pkl"',
      'model = joblib.load(MODEL_PATH)',
      'print(f"Modèle chargé depuis {MODEL_PATH}")',
      '',
      '# ── Schéma de la requête (Pydantic) ──',
      'class PredictionRequest(BaseModel):',
      '    experience: float = Field(..., ge=0, le=50)',
      '    job_title:  str',
      '    education:  str',
      '    location:   str',
      '',
      '    class Config:',
      '        schema_extra = {',
      '            "example": {',
      '                "experience": 5,',
      '                "job_title":  "data_scientist",',
      '                "education":  "master",',
      '                "location":   "paris_fr",',
      '            }',
      '        }',
      '',
      '# ── Schéma de la réponse ──',
      'class PredictionResponse(BaseModel):',
      '    predicted_salary: float',
      '    salary_min:       float',
      '    salary_max:       float',
      '    currency:         str',
      '    confidence:       float',
      '',
      '# ── Route POST /predict ──',
      '@app.post("/predict", response_model=PredictionResponse)',
      'async def predict_salary(request: PredictionRequest):',
      '    try:',
      '        X_input = pd.DataFrame([{',
      '            "experience": request.experience,',
      '            "job_title":  request.job_title,',
      '            "education":  request.education,',
      '            "location":   request.location,',
      '        }])',
      '        prediction = model.predict(X_input)[0]',
      '        uncertainty = 0.12',
      '        return PredictionResponse(',
      '            predicted_salary=round(float(prediction), 2),',
      '            salary_min=round(float(prediction * (1 - uncertainty)), 2),',
      '            salary_max=round(float(prediction * (1 + uncertainty)), 2),',
      '            currency="USD",',
      '            confidence=0.87,',
      '        )',
      '    except Exception as e:',
      '        raise HTTPException(status_code=500, detail=str(e))',
      '',
      '# ── Route GET /health ──',
      '@app.get("/health")',
      'async def health_check():',
      '    return {"status": "healthy", "model_loaded": model is not None}',
      '',
      '# Lancer : uvicorn main:app --reload --port 8000',
    ],
  },
  {
    id: 'requirements',
    title: '📦 Dépendances Python',
    filename: 'backend/requirements.txt',
    language: 'text',
    description: 'Toutes les librairies Python nécessaires (pip install -r requirements.txt)',
    lines: [
      '# backend/requirements.txt',
      '# Installer avec : pip install -r requirements.txt',
      '',
      'fastapi==0.104.1',
      'uvicorn[standard]==0.24.0',
      'pydantic==2.5.0',
      'joblib==1.3.2',
      'scikit-learn==1.3.2',
      'pandas==2.1.3',
      'numpy==1.26.2',
    ],
  },
  {
    id: 'api',
    title: '🔌 Service API Frontend',
    filename: 'frontend/src/services/api.ts',
    language: 'typescript',
    description: 'Service TypeScript pour connecter le frontend React au backend FastAPI réel',
    lines: [
      '// frontend/src/services/api.ts',
      '// Remplace le moteur JS local quand le backend est déployé',
      '',
      'const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";',
      '',
      'interface PredictRequest {',
      '  experience: number;',
      '  job_title:  string;',
      '  education:  string;',
      '  location:   string;',
      '}',
      '',
      'interface PredictResponse {',
      '  predicted_salary: number;',
      '  salary_min:       number;',
      '  salary_max:       number;',
      '  currency:         string;',
      '  confidence:       number;',
      '}',
      '',
      'export async function predictSalaryAPI(',
      '  data: PredictRequest',
      '): Promise<PredictResponse> {',
      '  const response = await fetch(`${API_URL}/predict`, {',
      '    method: "POST",',
      '    headers: { "Content-Type": "application/json" },',
      '    body: JSON.stringify(data),',
      '  });',
      '',
      '  if (!response.ok) {',
      '    const error = await response.json();',
      '    throw new Error(error.detail || "Erreur API");',
      '  }',
      '',
      '  return response.json();',
      '}',
      '',
      '// Usage dans un composant React :',
      '// const result = await predictSalaryAPI({',
      '//   experience: 5,',
      '//   job_title:  "data_scientist",',
      '//   education:  "master",',
      '//   location:   "paris_fr",',
      '// });',
      '// → { predicted_salary: 89100, currency: "USD", ... }',
    ],
  },
];

export default function CodeDocs() {
  const [activeTab, setActiveTab] = useState('ml');
  const [copied, setCopied] = useState(false);

  const activeBlock = codeBlocks.find(b => b.id === activeTab)!;
  const codeText = activeBlock.lines.join('\n');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-white">📖 Code Source Complet</h2>
          <p className="mt-2 text-slate-400">
            Code prêt à l&apos;emploi pour chaque couche du projet. Copie et adapte !
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-4 flex flex-wrap gap-2">
          {codeBlocks.map((block) => (
            <button
              key={block.id}
              onClick={() => setActiveTab(block.id)}
              className={[
                'rounded-lg px-4 py-2 text-sm font-medium transition-all',
                activeTab === block.id
                  ? 'bg-violet-500/20 text-violet-300 ring-1 ring-violet-500/30'
                  : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50 hover:text-slate-300',
              ].join(' ')}
            >
              {block.title}
            </button>
          ))}
        </div>

        {/* Code block */}
        <div className="overflow-hidden rounded-2xl border border-white/5 bg-slate-900">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/50" />
                <div className="h-3 w-3 rounded-full bg-amber-500/50" />
                <div className="h-3 w-3 rounded-full bg-emerald-500/50" />
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Code2 className="h-3.5 w-3.5" />
                <span className="font-mono">{activeBlock.filename}</span>
              </div>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-slate-400 transition-all hover:bg-slate-700 hover:text-slate-300"
            >
              {copied ? (
                <><Check className="h-3.5 w-3.5 text-emerald-400" /> Copié !</>
              ) : (
                <><Copy className="h-3.5 w-3.5" /> Copier</>
              )}
            </button>
          </div>

          {/* Description */}
          <div className="border-b border-white/5 bg-slate-800/30 px-4 py-2">
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-violet-400" />
              {activeBlock.description}
            </p>
          </div>

          {/* Code avec numéros de lignes */}
          <div className="overflow-auto max-h-96">
            <table className="w-full border-collapse text-xs font-mono">
              <tbody>
                {activeBlock.lines.map((line, i) => (
                  <tr key={i} className="hover:bg-white/[0.02]">
                    <td className="w-10 select-none border-r border-white/5 px-3 py-0.5 text-right text-slate-600">
                      {i + 1}
                    </td>
                    <td className="px-4 py-0.5 text-slate-300 whitespace-pre">
                      {line || '\u00A0'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Instructions de lancement */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              step: '1',
              title: 'Entraîner le modèle',
              color: 'border-violet-500/30 bg-violet-500/5',
              badgeColor: 'bg-violet-500/20 text-violet-300',
              commands: [
                'cd ml-model',
                'pip install scikit-learn joblib pandas',
                'python train.py',
              ],
            },
            {
              step: '2',
              title: 'Lancer le backend',
              color: 'border-cyan-500/30 bg-cyan-500/5',
              badgeColor: 'bg-cyan-500/20 text-cyan-300',
              commands: [
                'cd backend',
                'pip install -r requirements.txt',
                'uvicorn main:app --reload',
              ],
            },
            {
              step: '3',
              title: 'Lancer le frontend',
              color: 'border-emerald-500/30 bg-emerald-500/5',
              badgeColor: 'bg-emerald-500/20 text-emerald-300',
              commands: [
                'cd frontend',
                'npm install',
                'npm run dev',
              ],
            },
          ].map((item) => (
            <div key={item.step} className={['rounded-2xl border p-5', item.color].join(' ')}>
              <div className="mb-3 flex items-center gap-2">
                <span className={['rounded-full px-2.5 py-0.5 text-xs font-bold', item.badgeColor].join(' ')}>
                  Étape {item.step}
                </span>
                <h4 className="text-sm font-semibold text-white">{item.title}</h4>
              </div>
              <div className="space-y-1">
                {item.commands.map((cmd) => (
                  <div key={cmd} className="flex items-center gap-2 rounded-lg bg-slate-900/50 px-3 py-2">
                    <span className="text-slate-500">$</span>
                    <code className="text-xs font-mono text-slate-300">{cmd}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Déploiement */}
        <div className="mt-6 rounded-2xl border border-white/5 bg-slate-800/20 p-6">
          <h3 className="mb-4 text-base font-semibold text-white">🚀 Déploiement recommandé</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                service: 'Vercel',
                target: 'Frontend React',
                url: 'vercel.com',
                desc: 'Push sur GitHub → déploiement automatique. Gratuit pour les projets publics.',
                color: 'text-slate-300',
                badge: 'bg-slate-700/50',
              },
              {
                service: 'Render',
                target: 'Backend FastAPI',
                url: 'render.com',
                desc: 'Déploie l\'API Python gratuitement. Supporte les Web Services Python/Docker.',
                color: 'text-cyan-300',
                badge: 'bg-cyan-500/10',
              },
              {
                service: 'Railway',
                target: 'Backend + DB',
                url: 'railway.app',
                desc: 'Alternative à Render. Déploiement en 1 clic depuis GitHub. 5$ de crédit offert.',
                color: 'text-violet-300',
                badge: 'bg-violet-500/10',
              },
            ].map((d) => (
              <div key={d.service} className="rounded-xl border border-white/5 bg-slate-900/40 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className={['rounded-lg px-2 py-0.5 text-xs font-bold', d.badge, d.color].join(' ')}>
                    {d.service}
                  </span>
                  <span className="text-xs text-slate-500">{d.target}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{d.desc}</p>
                <p className="mt-2 text-xs font-mono text-slate-500">{d.url}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
