# ============================================================
# SCRIPT D'ENTRAÎNEMENT DU MODÈLE ML — SalaryAI
# ============================================================
# Étapes :
#   1. Génération d'un dataset synthétique (3000 lignes)
#      avec les mêmes features que le formulaire frontend
#   2. Prétraitement (OrdinalEncoder + StandardScaler)
#   3. Entraînement (GradientBoostingRegressor)
#   4. Évaluation (MAE, R²)
#   5. Sauvegarde → model.pkl
#
# Usage :
#   cd ml-model
#   pip install -r requirements.txt
#   python train.py
# ============================================================

import math
import numpy as np
import pandas as pd
import joblib
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OrdinalEncoder, StandardScaler
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

np.random.seed(42)

# ─── 1. Définition des valeurs possibles ──────────────────────
# Ces valeurs correspondent EXACTEMENT aux options du formulaire
# React (src/data/options.ts) — important pour l'encodage.

JOB_TITLES = [
    "software_engineer", "senior_software_engineer", "data_scientist",
    "data_analyst", "machine_learning_engineer", "devops_engineer",
    "cloud_architect", "frontend_developer", "backend_developer",
    "fullstack_developer", "product_manager", "project_manager",
    "ux_designer", "cybersecurity_engineer", "blockchain_developer",
    "mobile_developer", "data_engineer", "solutions_architect",
    "qa_engineer", "ai_engineer",
]

EDUCATION_LEVELS = [
    "high_school", "associate", "bachelor", "master", "mba", "phd",
    "bootcamp", "self_taught",
]

LOCATIONS = [
    "paris_fr", "lyon_fr", "bordeaux_fr", "toulouse_fr", "marseille_fr",
    "san_francisco_us", "new_york_us", "seattle_us", "austin_us", "boston_us",
    "london_uk", "manchester_uk", "edinburgh_uk",
    "berlin_de", "munich_de", "hamburg_de",
    "zurich_ch", "geneva_ch",
    "toronto_ca", "vancouver_ca", "montreal_ca",
    "amsterdam_nl", "singapore_sg",
    "sydney_au", "melbourne_au",
    "dubai_ae", "bangalore_in", "mumbai_in", "tokyo_jp",
    "remote_world", "remote_eu", "remote_us",
]

CONTRACT_TYPES = ["full_time", "part_time", "freelance", "internship", "contract"]

SECTORS = [
    "tech", "finance", "healthcare", "ecommerce", "consulting",
    "startup", "government", "education", "gaming", "media",
    "automotive", "energy",
]

# ─── 2. Tables de coefficients (miroir de salaryEngine.ts) ────
# Le dataset synthétique est généré avec la MÊME formule que
# le moteur JS — ainsi le modèle apprend des relations réelles
# et cohérentes avec ce que l'utilisateur voit déjà.

JOB_BASE_SALARY = {
    "software_engineer": 85000, "senior_software_engineer": 130000,
    "data_scientist": 100000, "data_analyst": 72000,
    "machine_learning_engineer": 120000, "devops_engineer": 110000,
    "cloud_architect": 145000, "frontend_developer": 82000,
    "backend_developer": 90000, "fullstack_developer": 95000,
    "product_manager": 105000, "project_manager": 88000,
    "ux_designer": 78000, "cybersecurity_engineer": 115000,
    "blockchain_developer": 125000, "mobile_developer": 92000,
    "data_engineer": 108000, "solutions_architect": 140000,
    "qa_engineer": 75000, "ai_engineer": 135000,
}

LOCATION_MULTIPLIER = {
    "san_francisco_us": 1.45, "new_york_us": 1.35, "seattle_us": 1.30,
    "boston_us": 1.20, "austin_us": 1.10, "zurich_ch": 1.40,
    "geneva_ch": 1.38, "london_uk": 1.15, "manchester_uk": 0.95,
    "edinburgh_uk": 0.92, "berlin_de": 1.00, "munich_de": 1.05,
    "hamburg_de": 0.98, "paris_fr": 0.90, "lyon_fr": 0.78,
    "bordeaux_fr": 0.75, "toulouse_fr": 0.76, "marseille_fr": 0.72,
    "toronto_ca": 1.05, "vancouver_ca": 1.00, "montreal_ca": 0.92,
    "amsterdam_nl": 1.08, "singapore_sg": 1.12, "sydney_au": 1.10,
    "melbourne_au": 1.05, "dubai_ae": 1.15, "bangalore_in": 0.35,
    "mumbai_in": 0.38, "tokyo_jp": 0.95, "remote_world": 0.85,
    "remote_eu": 0.88, "remote_us": 1.15,
}

EDUCATION_BONUS = {
    "high_school": -8000, "associate": -2000, "bachelor": 0,
    "master": 12000, "mba": 18000, "phd": 22000,
    "bootcamp": -3000, "self_taught": -5000,
}

CONTRACT_MULTIPLIER = {
    "full_time": 1.0, "part_time": 0.6, "freelance": 1.25,
    "internship": 0.25, "contract": 0.95,
}

SECTOR_MULTIPLIER = {
    "tech": 1.10, "finance": 1.20, "healthcare": 1.00, "ecommerce": 0.95,
    "consulting": 1.08, "startup": 0.90, "government": 0.80,
    "education": 0.75, "gaming": 0.92, "media": 0.85,
    "automotive": 0.98, "energy": 1.05,
}

EXPERIENCE_COEFFICIENT = 4500  # $ par an (même valeur que salaryEngine.ts)

# ─── 3. Génération du dataset synthétique ─────────────────────

def compute_salary(experience: int, job: str, education: str, location: str,
                   contract_type: str, sector: str, skills_count: int) -> float:
    """
    Reproduit la formule de salaryEngine.ts en Python.
    skills_count représente le nombre de skills 'premium' sélectionnées.
    """
    base = JOB_BASE_SALARY.get(job, 80000)

    # Expérience avec courbe logarithmique pour les seniors
    if experience <= 10:
        exp_factor = experience
    else:
        exp_factor = 10 + math.log(experience - 9) * 3
    exp_bonus = exp_factor * EXPERIENCE_COEFFICIENT

    edu_bonus = EDUCATION_BONUS.get(education, 0)
    skills_bonus = skills_count * 3500

    gross = base + exp_bonus + edu_bonus + skills_bonus

    loc_mult = LOCATION_MULTIPLIER.get(location, 1.0)
    con_mult = CONTRACT_MULTIPLIER.get(contract_type, 1.0)
    sec_mult = SECTOR_MULTIPLIER.get(sector, 1.0)

    salary = gross * loc_mult * con_mult * sec_mult

    # Bruit réaliste ±15% pour simuler la variabilité du marché
    noise = np.random.uniform(0.85, 1.15)
    return max(salary * noise, 10000)  # plancher à 10 000 $


print("📊 Génération du dataset synthétique...")
N = 4000  # nombre de lignes

records = []
for _ in range(N):
    experience   = np.random.randint(0, 31)
    job          = np.random.choice(JOB_TITLES)
    education    = np.random.choice(EDUCATION_LEVELS)
    location     = np.random.choice(LOCATIONS)
    contract     = np.random.choice(CONTRACT_TYPES)
    sector       = np.random.choice(SECTORS)
    skills_count = np.random.randint(0, 6)  # 0–5 skills premium

    salary = compute_salary(experience, job, education, location,
                            contract, sector, skills_count)
    records.append({
        "experience":    experience,
        "job":           job,
        "education":     education,
        "location":      location,
        "contract_type": contract,
        "sector":        sector,
        "skills_count":  skills_count,
        "salary":        salary,
    })

df = pd.DataFrame(records)
print(f"   ✓ {len(df)} lignes générées")
print(f"   Salaire moyen  : ${df['salary'].mean():,.0f}")
print(f"   Salaire min    : ${df['salary'].min():,.0f}")
print(f"   Salaire max    : ${df['salary'].max():,.0f}")

# ─── 4. Préparation des features et pipeline ──────────────────

CATEGORICAL_FEATURES = ["job", "education", "location", "contract_type", "sector"]
NUMERIC_FEATURES     = ["experience", "skills_count"]

X = df[CATEGORICAL_FEATURES + NUMERIC_FEATURES]
y = df["salary"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

preprocessor = ColumnTransformer(transformers=[
    # OrdinalEncoder : convertit les catégories en entiers
    # handle_unknown='use_encoded_value' → gère les valeurs inconnues
    ("cat", OrdinalEncoder(
        categories=[
            JOB_TITLES, EDUCATION_LEVELS, LOCATIONS,
            CONTRACT_TYPES, SECTORS
        ],
        handle_unknown="use_encoded_value",
        unknown_value=-1,
    ), CATEGORICAL_FEATURES),

    # StandardScaler : normalise experience et skills_count
    ("num", StandardScaler(), NUMERIC_FEATURES),
])

model = Pipeline(steps=[
    ("preprocessor", preprocessor),
    # GradientBoosting : meilleur qu'une régression linéaire simple
    # pour des données tabulaires avec plusieurs catégories
    ("regressor", GradientBoostingRegressor(
        n_estimators=200,
        max_depth=5,
        learning_rate=0.1,
        random_state=42,
    )),
])

# ─── 5. Entraînement ──────────────────────────────────────────

print("\n🤖 Entraînement du modèle GradientBoosting...")
model.fit(X_train, y_train)
print("   ✓ Entraînement terminé")

# ─── 6. Évaluation ────────────────────────────────────────────

y_pred = model.predict(X_test)
mae = mean_absolute_error(y_test, y_pred)
r2  = r2_score(y_test, y_pred)

print(f"\n📈 Évaluation sur le jeu de test ({len(X_test)} exemples) :")
print(f"   MAE (erreur absolue moyenne) : ${mae:,.0f}")
print(f"   R² (coefficient de détermination) : {r2:.4f}")

# ─── 7. Sauvegarde ────────────────────────────────────────────

MODEL_PATH = "model.pkl"
joblib.dump(model, MODEL_PATH)
print(f"\n✅ Modèle sauvegardé → {MODEL_PATH}")

# ─── 8. Sauvegarde des métadonnées du modèle ──────────────────
import json
from datetime import datetime

model_info = {
    "training_date": datetime.now().isoformat(timespec="seconds"),
    "algorithm":     "GradientBoostingRegressor",
    "n_estimators":  200,
    "max_depth":     5,
    "n_samples":     N,
    "n_test":        len(X_test),
    "mae":           round(mae),
    "r2":            round(r2, 4),
    "features":      CATEGORICAL_FEATURES + NUMERIC_FEATURES,
}

INFO_PATH = "model_info.json"
with open(INFO_PATH, "w", encoding="utf-8") as f:
    json.dump(model_info, f, indent=2)

print(f"📄 Métadonnées sauvegardées → {INFO_PATH}")
print("   → Lancez maintenant : cd ../backend && python -m uvicorn main:app --reload")
