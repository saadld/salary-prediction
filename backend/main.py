# ============================================================
# BACKEND FASTAPI — SalaryAI
# ============================================================
# Endpoint principal : POST /predict
#
# Flow :
#   React → POST /predict (JSON) → model.pkl → PredictionResult
#
# Lancement :
#   cd backend
#   pip install -r requirements.txt
#   uvicorn main:app --reload --port 8000
#
# Docs interactives : http://localhost:8000/docs
# ============================================================

import math
import os
import time
import json
import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from typing import List

# ─── Chargement du modèle ML ──────────────────────────────────
# On cherche model.pkl dans ../ml-model/ (relatif à ce fichier)
MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "ml-model", "model.pkl")

try:
    model = joblib.load(MODEL_PATH)
    print(f"✅ Modèle chargé : {os.path.abspath(MODEL_PATH)}")
except FileNotFoundError:
    print(f"❌ model.pkl introuvable : {MODEL_PATH}")
    print("   → Lancez d'abord : cd ml-model && python train.py")
    model = None

# Chargement des métadonnées du modèle (généré par train.py)
INFO_PATH = os.path.join(os.path.dirname(__file__), "..", "ml-model", "model_info.json")
try:
    with open(INFO_PATH, encoding="utf-8") as f:
        model_info: dict = json.load(f)
except FileNotFoundError:
    model_info = {}

START_TIME = time.time()

# ─── Application FastAPI ──────────────────────────────────────
app = FastAPI(
    title="SalaryAI — API de Prédiction de Salaire",
    description="Prédit le salaire annuel à partir d'un profil professionnel.",
    version="1.0.0",
)

# CORS : autorise le frontend Vite (localhost:5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Schémas Pydantic (validation des entrées) ────────────────

VALID_JOBS = [
    "software_engineer", "senior_software_engineer", "data_scientist",
    "data_analyst", "machine_learning_engineer", "devops_engineer",
    "cloud_architect", "frontend_developer", "backend_developer",
    "fullstack_developer", "product_manager", "project_manager",
    "ux_designer", "cybersecurity_engineer", "blockchain_developer",
    "mobile_developer", "data_engineer", "solutions_architect",
    "qa_engineer", "ai_engineer",
]

VALID_EDUCATION = [
    "high_school", "associate", "bachelor", "master",
    "mba", "phd", "bootcamp", "self_taught",
]

VALID_LOCATIONS = [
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

VALID_CONTRACTS = ["full_time", "part_time", "freelance", "internship", "contract"]

VALID_SECTORS = [
    "tech", "finance", "healthcare", "ecommerce", "consulting",
    "startup", "government", "education", "gaming", "media",
    "automotive", "energy",
]

PREMIUM_SKILLS = {
    "Machine Learning", "Deep Learning", "Kubernetes",
    "AWS", "GCP", "Azure", "Rust", "Go", "Spark", "Kafka",
}


class PredictRequest(BaseModel):
    experience:   int   = Field(..., ge=0, le=30, description="Années d'expérience (0–30)")
    jobTitle:     str   = Field(..., description="Identifiant du poste (ex: software_engineer)")
    education:    str   = Field(..., description="Niveau d'éducation (ex: bachelor)")
    location:     str   = Field(..., description="Localisation (ex: paris_fr)")
    contractType: str   = Field("full_time", description="Type de contrat")
    sector:       str   = Field("tech", description="Secteur d'activité")
    skills:       List[str] = Field(default_factory=list, description="Liste de compétences")

    @field_validator("jobTitle")
    @classmethod
    def validate_job(cls, v: str) -> str:
        if v not in VALID_JOBS:
            raise ValueError(f"Poste invalide : '{v}'. Valeurs acceptées : {VALID_JOBS}")
        return v

    @field_validator("education")
    @classmethod
    def validate_education(cls, v: str) -> str:
        if v not in VALID_EDUCATION:
            raise ValueError(f"Éducation invalide : '{v}'. Valeurs acceptées : {VALID_EDUCATION}")
        return v

    @field_validator("location")
    @classmethod
    def validate_location(cls, v: str) -> str:
        if v not in VALID_LOCATIONS:
            raise ValueError(f"Localisation invalide : '{v}'. Valeurs acceptées : {VALID_LOCATIONS}")
        return v

    @field_validator("contractType")
    @classmethod
    def validate_contract(cls, v: str) -> str:
        if v not in VALID_CONTRACTS:
            raise ValueError(f"Contrat invalide : '{v}'")
        return v

    @field_validator("sector")
    @classmethod
    def validate_sector(cls, v: str) -> str:
        if v not in VALID_SECTORS:
            raise ValueError(f"Secteur invalide : '{v}'")
        return v


# ─── Helpers (miroir de salaryEngine.ts) ──────────────────────

def get_currency(location: str) -> str:
    if location.endswith("_fr") or location.endswith("_de") \
       or location.endswith("_nl") or location.endswith("_eu"):
        return "EUR"
    if location.endswith("_uk"):  return "GBP"
    if location.endswith("_ch"):  return "CHF"
    if location.endswith("_ca"):  return "CAD"
    if location.endswith("_au"):  return "AUD"
    if location.endswith("_in"):  return "INR"
    if location.endswith("_jp"):  return "JPY"
    if location.endswith("_ae"):  return "AED"
    if location.endswith("_sg"):  return "SGD"
    return "USD"


def get_market_demand(job: str) -> str:
    high = {"machine_learning_engineer", "ai_engineer", "devops_engineer",
            "cloud_architect", "cybersecurity_engineer", "data_engineer"}
    med  = {"software_engineer", "data_scientist", "fullstack_developer",
            "backend_developer", "blockchain_developer"}
    if job in high: return "🔥 Très forte"
    if job in med:  return "📈 Forte"
    return "📊 Modérée"


def get_salary_growth(job: str) -> str:
    growth_map = {
        "machine_learning_engineer": "+15% / an",
        "ai_engineer":              "+18% / an",
        "data_scientist":           "+12% / an",
        "cloud_architect":          "+13% / an",
        "cybersecurity_engineer":   "+14% / an",
        "devops_engineer":          "+11% / an",
        "software_engineer":        "+9% / an",
    }
    return growth_map.get(job, "+7% / an")


def get_vs_median(salary: float, location: str) -> str:
    medians = {
        "san_francisco_us": 145000, "new_york_us": 130000,
        "london_uk": 85000, "paris_fr": 52000,
        "berlin_de": 68000, "remote_world": 75000,
    }
    median = medians.get(location, 70000)
    diff = round(((salary - median) / median) * 100)
    return f"+{diff}% au-dessus" if diff > 0 else f"{diff}% en-dessous"


def get_job_popularity(job: str) -> str:
    popular = {"software_engineer", "data_scientist", "fullstack_developer", "product_manager"}
    return "⭐ Très demandé" if job in popular else "✅ Demandé"


def build_similar_profiles(salary: float, experience: int) -> list:
    return [
        {
            "profile":    "Profil junior similaire",
            "salary":     round(salary * 0.85),
            "experience": max(0, experience - 2),
        },
        {
            "profile":    "Votre profil estimé",
            "salary":     round(salary),
            "experience": experience,
        },
        {
            "profile":    "Profil senior similaire",
            "salary":     round(salary * 1.18),
            "experience": experience + 3,
        },
    ]


def build_market_insights(job: str, salary: float, location: str) -> list:
    return [
        {"label": "Demande marché",            "value": get_market_demand(job),           "trend": "up"},
        {"label": "Croissance salariale annuelle", "value": get_salary_growth(job),        "trend": "up"},
        {"label": "Vs. Médiane nationale",     "value": get_vs_median(salary, location),   "trend": "up" if salary > 80000 else "down"},
        {"label": "Popularité du poste",       "value": get_job_popularity(job),           "trend": "stable"},
    ]

@app.get("/", summary="Page d'accueil")
def read_root():
    """Affiche un message de bienvenue pour éviter les 404 à la racine."""
    return {
        "status": "online",
        "message": "Bienvenue sur l'API SalaryAI (FastAPI)",
        "documentation": "/docs",
        "health_check": "/health"
    }

@app.get("/.well-known/appspecific/com.chrome.devtools.json")
def chrome_devtools_fix():
    """Silences Chrome DevTools 404 noise."""
    return {}

@app.get("/health", summary="Health check détaillé")
def health():
    """Retourne l'état du serveur, du modèle et les métriques d'entraînement."""
    uptime = round(time.time() - START_TIME)
    return {
        "status":        "ok" if model is not None else "degraded",
        "model_loaded":  model is not None,
        "uptime_seconds": uptime,
        "model_info":    model_info or {"note": "Relancez python train.py pour générer model_info.json"},
    }


# ─── Endpoint principal : POST /predict ───────────────────────

@app.post("/predict", summary="Prédire un salaire annuel")
def predict(req: PredictRequest):
    """
    Prend un profil professionnel et retourne une estimation de salaire
    avec intervalle de confiance, profils similaires et insights marché.
    """
    if model is None:
        raise HTTPException(
            status_code=503,
            detail="Le modèle ML n'est pas chargé. "
                   "Lancez d'abord : cd ml-model && python train.py",
        )

    # Compter les skills premium (feature du modèle)
    skills_count = sum(1 for s in req.skills if s in PREMIUM_SKILLS)

    # Construire le DataFrame d'entrée (ordre des colonnes = celui du training)
    input_df = pd.DataFrame([{
        "job":           req.jobTitle,
        "education":     req.education,
        "location":      req.location,
        "contract_type": req.contractType,
        "sector":        req.sector,
        "experience":    req.experience,
        "skills_count":  skills_count,
    }])

    try:
        predicted_salary = float(model.predict(input_df)[0])
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur de prédiction : {str(e)}")

    predicted_salary = max(predicted_salary, 10000)  # plancher

    # Intervalle de confiance ±12%
    uncertainty = 0.12
    salary_min = round(predicted_salary * (1 - uncertainty))
    salary_max = round(predicted_salary * (1 + uncertainty))

    # Score de confiance (0.65 → 0.95)
    confidence = min(0.95, 0.65 + (len(req.skills) * 0.02) + (0.08 if req.experience > 0 else 0))

    return {
        "predicted_salary": round(predicted_salary),
        "salary_min":        salary_min,
        "salary_max":        salary_max,
        "currency":          get_currency(req.location),
        "confidence":        round(confidence, 4),
        "similar_profiles":  build_similar_profiles(predicted_salary, req.experience),
        "market_insights":   build_market_insights(req.jobTitle, predicted_salary, req.location),
        "source":            "api",
    }
