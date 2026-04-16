# 🤖 SalaryAI — Salary Prediction with Real Machine Learning

> A full-stack application that predicts annual salaries using a real scikit-learn ML model,
> a FastAPI backend, and a React + TypeScript frontend — built as a complete learning project.

---

## 📐 Architecture

```
┌──────────────────────────────────────────────────────────┐
│                  React Frontend (Vite)                   │
│                   localhost:5173                         │
│                                                          │
│  PredictionForm.tsx  →  salaryEngine.ts                  │
│         ▼                                                │
│  fetch POST /predict  (timeout 8s)                       │
│         ▼                                                │
│  ┌─────────────────────────────────────────────────┐     │
│  │         FastAPI Backend  (localhost:8000)        │     │
│  │                                                 │     │
│  │  1. Valide l'input (Pydantic)                   │     │
│  │  2. skills[] → skills_count (premium)           │     │
│  │  3. Pipeline sklearn → GradientBoosting         │     │
│  │  4. Calcule salary_min/max, confidence, ...     │     │
│  └─────────────────────────────────────────────────┘     │
│         ▼                                                │
│  { predicted_salary, salary_min, salary_max,             │
│    currency, confidence, similar_profiles,               │
│    market_insights, source: "api" }                      │
│         ▼                                                │
│  ResultCard.tsx  ←  affiche le résultat                  │
└──────────────────────────────────────────────────────────┘

Si le backend est hors-ligne → repli automatique sur le
moteur JavaScript local (salaryEngine.ts) sans erreur visible.
```

---

## ✨ Fonctionnalités

| Fonctionnalité | Détail |
|---|---|
| 🤖 Modèle ML réel | GradientBoostingRegressor (scikit-learn) entraîné sur 4000 exemples |
| ⚡ API REST | FastAPI avec validation Pydantic et CORS configuré |
| 🔄 Fallback automatique | Si le backend est hors-ligne, l'app utilise le moteur JS local |
| 🟢 Badge de connexion | Le formulaire affiche si la prédiction vient du vrai ML ou du mode local |
| 📊 Résultats riches | Salaire prédit + intervalle de confiance + profils similaires + insights marché |
| 📡 `/health` endpoint | Infos uptime + métriques du modèle (MAE, R², date d'entraînement) |
| 📄 `model_info.json` | Métadonnées du modèle sauvegardées après chaque entraînement |

---

## 🛠️ Stack technique

### Frontend
| Outil | Version | Rôle |
|---|---|---|
| React | 19 | UI |
| TypeScript | 5.9 | Typage |
| Vite | 7 | Bundler / Dev server |
| Tailwind CSS | 4 | Styles |
| Framer Motion | 12 | Animations |
| Recharts | 3 | Graphiques |
| Lucide React | 1.8 | Icônes |

### Backend
| Outil | Version | Rôle |
|---|---|---|
| Python | 3.12 | Langage |
| FastAPI | 0.136+ | Framework API |
| Uvicorn | 0.44+ | Serveur ASGI |
| scikit-learn | 1.8+ | ML pipeline |
| pandas | 2.3+ | Manipulation de données |
| numpy | 2.0+ | Calcul numérique |
| joblib | 1.5+ | Sérialisation modèle |
| Pydantic | 2 | Validation des entrées |

---

## 📁 Structure du projet

```
salary-prediction/
│
├── src/                             # Frontend React
│   ├── components/
│   │   ├── PredictionForm.tsx       # Formulaire (badge connexion dynamique)
│   │   ├── ResultCard.tsx           # Affichage des résultats
│   │   ├── ArchitectureDiagram.tsx  # Diagramme pédagogique
│   │   ├── CodeDocs.tsx             # Documentation du code
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── LoadingState.tsx
│   │   └── Footer.tsx
│   ├── services/
│   │   └── salaryEngine.ts          # Appel API + fallback local
│   ├── types/
│   │   └── index.ts                 # Types TypeScript (PredictionResult, etc.)
│   ├── data/
│   │   └── options.ts               # Options des dropdowns (postes, villes...)
│   ├── utils/
│   │   └── cn.ts                    # Utilitaire de classes CSS
│   ├── App.tsx                      # Composant racine
│   ├── main.tsx
│   └── index.css
│
├── ml-model/                        # Modèle Machine Learning
│   ├── train.py                     # Script d'entraînement
│   ├── requirements.txt             # Dépendances Python ML
│   ├── model.pkl                    # Modèle entraîné (généré)
│   └── model_info.json              # Métriques du modèle (généré)
│
├── backend/                         # API FastAPI
│   ├── main.py                      # Serveur FastAPI
│   └── requirements.txt             # Dépendances Python backend
│
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

---

## 🚀 Installation et lancement

### Prérequis

- **Node.js** ≥ 18 et npm
- **Python** ≥ 3.10 (testé avec 3.12)

### Étape 1 — Installer les dépendances Python

```bash
pip install scikit-learn pandas numpy joblib fastapi "uvicorn[standard]" pydantic
```

### Étape 2 — Entraîner le modèle ML

```bash
cd ml-model
python train.py
```

Sortie attendue :
```
📊 Génération du dataset synthétique...
   ✓ 4000 lignes générées
🤖 Entraînement du modèle GradientBoosting...
   ✓ Entraînement terminé
📈 Évaluation sur le jeu de test (800 exemples) :
   MAE (erreur absolue moyenne) : $14,224
   R² (coefficient de détermination) : 0.9364
✅ Modèle sauvegardé → model.pkl
📄 Métadonnées sauvegardées → model_info.json
```

### Étape 3 — Démarrer le backend FastAPI

Dans un **nouveau terminal** :

```bash
cd backend
python -m uvicorn main:app --reload --port 8000
```

> ⚠️ Si `uvicorn` n'est pas reconnu en tant que commande, utilisez toujours `python -m uvicorn`.

Vérifiez :
- **http://localhost:8000** → `{ "status": "ok", ... }`
- **http://localhost:8000/docs** → Interface Swagger interactive
- **http://localhost:8000/health** → Métriques du modèle

### Étape 4 — Démarrer le frontend

Dans un **nouveau terminal** :

```bash
npm install     # première fois seulement
npm run dev
```

Ouvrez **http://localhost:5173** dans votre navigateur.

---

## 📡 Référence API

### `POST /predict`

Prédit le salaire annuel à partir d'un profil professionnel.

**Request body :**
```json
{
  "experience":   5,
  "jobTitle":     "data_scientist",
  "education":    "master",
  "location":     "paris_fr",
  "contractType": "full_time",
  "sector":       "tech",
  "skills":       ["Python", "Machine Learning", "SQL"]
}
```

**Response :**
```json
{
  "predicted_salary": 111291,
  "salary_min":       97936,
  "salary_max":       124646,
  "currency":         "EUR",
  "confidence":       0.95,
  "source":           "api",
  "similar_profiles": [
    { "profile": "Profil junior similaire", "salary": 94597, "experience": 3 },
    { "profile": "Votre profil estimé",     "salary": 111291, "experience": 5 },
    { "profile": "Profil senior similaire", "salary": 131323, "experience": 8 }
  ],
  "market_insights": [
    { "label": "Demande marché",             "value": "📈 Forte",    "trend": "up" },
    { "label": "Croissance salariale annuelle", "value": "+12% / an", "trend": "up" },
    { "label": "Vs. Médiane nationale",      "value": "+114% au-dessus", "trend": "up" },
    { "label": "Popularité du poste",        "value": "⭐ Très demandé", "trend": "stable" }
  ]
}
```

**Codes d'erreur :**
| Code | Signification |
|------|--------------|
| 422 | Données invalides (valeur inconnue pour job, education, location, etc.) |
| 503 | Modèle ML non chargé (relancez `python train.py`) |

---

### `GET /health`

Retourne l'état du serveur et les métriques du modèle.

```json
{
  "status": "ok",
  "model_loaded": true,
  "uptime_seconds": 142,
  "model_info": {
    "training_date": "2026-04-17T00:35:00",
    "algorithm": "GradientBoostingRegressor",
    "n_estimators": 200,
    "max_depth": 5,
    "n_samples": 4000,
    "n_test": 800,
    "mae": 14224,
    "r2": 0.9364,
    "features": ["job", "education", "location", "contract_type", "sector", "experience", "skills_count"]
  }
}
```

---

## 🤖 Comment fonctionne le modèle ML

### Dataset synthétique

Le script `train.py` génère **4000 exemples** avec les mêmes Features que le formulaire React :

| Feature | Type | Valeurs |
|---------|------|---------|
| `experience` | Numérique | 0–30 ans |
| `job` | Catégoriel | 20 postes tech |
| `education` | Catégoriel | 8 niveaux |
| `location` | Catégoriel | 32 villes/pays |
| `contract_type` | Catégoriel | 5 types |
| `sector` | Catégoriel | 12 secteurs |
| `skills_count` | Numérique | 0–5 skills premium |

Le **salaire cible** est calculé avec la même formule que le moteur JS, plus un bruit aléatoire ±15%.

### Pipeline scikit-learn

```
Input DataFrame
      │
      ▼
ColumnTransformer
  ├── OrdinalEncoder  → colonnes catégorielles (job, education, location, ...)
  └── StandardScaler  → colonnes numériques (experience, skills_count)
      │
      ▼
GradientBoostingRegressor
  ├── n_estimators = 200
  ├── max_depth    = 5
  └── learning_rate = 0.1
      │
      ▼
predicted_salary (USD)
```

### Performances

| Métrique | Valeur |
|----------|--------|
| MAE (Mean Absolute Error) | ~$14 000 |
| R² (Coefficient of Determination) | ~0.936 |
| Dataset taille | 4 000 exemples |
| Train / Test split | 80% / 20% |

---

## 🔄 Mode fallback

Si le backend FastAPI est hors-ligne (pas lancé, crash, timeout > 8s), `salaryEngine.ts` bascule **silencieusement** sur le moteur de calcul JavaScript local.

- ✅ L'app continue de fonctionner
- ⚠️ Le badge en bas du formulaire passe en jaune avec un message d'aide
- 📋 La console du navigateur affiche les commandes pour relancer le backend
- La réponse contient `"source": "local"` au lieu de `"source": "api"`

---

## 💡 Pour aller plus loin

- **Remplacer le dataset synthétique** par un vrai dataset public (ex: [Kaggle DS Salaries](https://www.kaggle.com/datasets/saurabhshahane/data-science-jobs-salaries))
- **Améliorer le modèle** : tester `RandomForestRegressor`, `XGBRegressor`, ou `Ridge`
- **Ajouter une base de données** : sauvegarder les prédictions en PostgreSQL
- **Déployer** : le backend sur Railway / Render, le frontend sur Vercel

---

## 📄 Licence

Ce projet est un projet éducatif. Libre d'utilisation pour apprendre et s'améliorer.
