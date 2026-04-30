"""
============================================================
SCRIPT D'ENTRAÎNEMENT DYNAMIQUE — SalaryAI
============================================================
Ce script s'adapte automatiquement au dataset final généré.
Il n'utilise plus de listes hardcodées pour les jobs ou les lieux.
============================================================
"""

import os
import joblib
import json
import pandas as pd
import numpy as np
from datetime import datetime
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OrdinalEncoder, StandardScaler
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score

# ─── Chargement du dataset ────────────────────────────────────
DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
FINAL_CSV = os.path.join(DATA_DIR, "dataset_final.csv")

if not os.path.exists(FINAL_CSV):
    print("❌ Dataset introuvable. Lancez d'abord : python download_data.py")
    exit(1)

df = pd.read_csv(FINAL_CSV)
print(f"📂 Dataset chargé : {FINAL_CSV} ({len(df)} lignes)")

# ─── Préparation des features ─────────────────────────────────
CATEGORICAL_FEATURES = ["job", "education", "location", "contract_type", "sector"]
NUMERIC_FEATURES     = ["experience", "skills_count"]

# On récupère les catégories uniques présentes dans les données
categories = [df[col].unique().tolist() for col in CATEGORICAL_FEATURES]

X = df[CATEGORICAL_FEATURES + NUMERIC_FEATURES]
y = df["salary"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ─── Pipeline ML ──────────────────────────────────────────────
preprocessor = ColumnTransformer(transformers=[
    ("cat", OrdinalEncoder(
        categories=categories,
        handle_unknown="use_encoded_value",
        unknown_value=-1,
    ), CATEGORICAL_FEATURES),
    ("num", StandardScaler(), NUMERIC_FEATURES),
])

model = Pipeline(steps=[
    ("preprocessor", preprocessor),
    ("regressor", GradientBoostingRegressor(
        n_estimators=300,
        max_depth=6,
        learning_rate=0.05,
        random_state=42,
    )),
])

# ─── Entraînement ─────────────────────────────────────────────
print("\n🤖 Entraînement du modèle GradientBoosting sur données RÉELLES...")
model.fit(X_train, y_train)

# ─── Évaluation ───────────────────────────────────────────────
y_pred = model.predict(X_test)
mae = mean_absolute_error(y_test, y_pred)
r2  = r2_score(y_test, y_pred)

print(f"📈 MAE : ${mae:,.0f}")
print(f"📈 R²  : {r2:.4f}")

# ─── Sauvegarde ───────────────────────────────────────────────
joblib.dump(model, "model.pkl")

model_info = {
    "training_date": datetime.now().isoformat(timespec="seconds"),
    "algorithm":     "GradientBoostingRegressor",
    "n_samples":     len(df),
    "mae":           round(mae),
    "r2":            round(r2, 4),
    "features":      CATEGORICAL_FEATURES + NUMERIC_FEATURES,
    "categories":    {col: cats for col, cats in zip(CATEGORICAL_FEATURES, categories)}
}

with open("model_info.json", "w", encoding="utf-8") as f:
    json.dump(model_info, f, indent=2)

print("\n✅ Modèle et métadonnées sauvegardés.")
