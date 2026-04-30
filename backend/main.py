"""
============================================================
BACKEND FASTAPI DYNAMIQUE — SalaryAI
============================================================
Ce backend charge ses catégories de validation directement 
depuis le modèle entraîné (model_info.json).
============================================================
"""

import os
import json
import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from typing import List

# ─── Configuration ──────────────────────────────────────────────
ML_MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "ml-model")
MODEL_PATH   = os.path.join(ML_MODEL_DIR, "model.pkl")
INFO_PATH    = os.path.join(ML_MODEL_DIR, "model_info.json")

# Chargement du modèle
try:
    model = joblib.load(MODEL_PATH)
    print(f"✅ Modèle chargé : {MODEL_PATH}")
except:
    model = None
    print("⚠️ Modèle non trouvé.")

# Chargement des catégories dynamiques
try:
    with open(INFO_PATH, encoding="utf-8") as f:
        model_info = json.load(f)
        CATEGORIES = model_info.get("categories", {})
except:
    CATEGORIES = {}
    print("⚠️ Métadonnées non trouvées.")

app = FastAPI(title="SalaryAI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictRequest(BaseModel):
    experience:   int
    jobTitle:     str
    education:    str
    location:     str
    contractType: str = "full_time"
    sector:       str = "tech"
    skills:       List[str] = []

    @field_validator("jobTitle")
    def validate_job(cls, v):
        valid = CATEGORIES.get("job", [])
        if valid and v not in valid:
            raise ValueError(f"Job '{v}' non présent dans le dataset.")
        return v

    @field_validator("location")
    def validate_location(cls, v):
        valid = CATEGORIES.get("location", [])
        if valid and v not in valid:
            raise ValueError(f"Ville '{v}' non présente dans le dataset.")
        return v

@app.post("/predict")
def predict(req: PredictRequest):
    if model is None:
        raise HTTPException(status_code=503, detail="Modèle non chargé.")

    input_df = pd.DataFrame([{
        "job":           req.jobTitle,
        "education":     req.education,
        "location":      req.location,
        "contract_type": req.contractType,
        "sector":        req.sector,
        "experience":    req.experience,
        "skills_count":  3, # Valeur neutre
    }])

    try:
        prediction = float(model.predict(input_df)[0])
        prediction = max(prediction, 12000)
        
        return {
            "predicted_salary": round(prediction),
            "salary_min":       round(prediction * 0.85),
            "salary_max":       round(prediction * 1.15),
            "currency":         "EUR",
            "confidence":       0.7,
            "similar_profiles": [],
            "market_insights":  [
                {"label": "Basé sur", "value": "Données réelles EU 2020", "trend": "stable"}
            ],
            "source": "real_data_model"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health():
    return {"status": "ok", "model_info": model_info}
