"""
============================================================
TÉLÉCHARGEMENT & ADAPTATION DU PROJET AUX DONNÉES RÉELLES
============================================================
Dataset : IT Salary Survey EU 2020 (Kaggle)
Source : parulpandey/2020-it-salary-survey-for-eu-region

Ce script synchronise le frontend et le backend avec les données
réelles du fichier CSV.
============================================================
"""

import os
import pandas as pd
import numpy as np
import kagglehub

# ── Configuration ───────────────────────────────────────────────
BASE_DIR     = os.path.dirname(os.path.dirname(__file__))
DATA_DIR     = os.path.join(os.path.dirname(__file__), "data")
FINAL_CSV    = os.path.join(DATA_DIR, "dataset_final.csv")
OPTIONS_TS   = os.path.join(BASE_DIR, "src", "data", "options.ts")

os.makedirs(DATA_DIR, exist_ok=True)

def to_slug(text):
    if pd.isna(text): return "other"
    return str(text).strip().lower().replace(" ", "_").replace("/", "_").replace("-", "_").replace(".", "_")

def download_and_process():
    print("📥 Téléchargement du dataset IT Salary Survey EU 2020...")
    path = kagglehub.dataset_download("parulpandey/2020-it-salary-survey-for-eu-region")
    csv_path = os.path.join(path, "IT Salary Survey EU  2020.csv")
    
    df = pd.read_csv(csv_path)
    
    mapping = {
        'Position ': 'job_raw',
        'Total years of experience': 'experience',
        'Yearly brutto salary (without bonus and stocks) in EUR': 'salary',
        'City': 'location_raw'
    }
    
    df = df[list(mapping.keys())].rename(columns=mapping)
    df['salary'] = pd.to_numeric(df['salary'], errors='coerce')
    df['experience'] = pd.to_numeric(df['experience'].astype(str).str.replace(',', '.').str.extract('(\d+\.?\d*)')[0], errors='coerce')
    
    df = df.dropna(subset=['salary', 'experience', 'job_raw', 'location_raw'])
    df = df[(df['salary'] > 15000) & (df['salary'] < 400000)]
    
    # On crée les slugs
    df['job'] = df['job_raw'].apply(to_slug)
    df['location'] = df['location_raw'].apply(to_slug)
    
    # Sélection des tops
    top_jobs_raw = df['job_raw'].value_counts().head(40)
    top_locs_raw = df['location_raw'].value_counts().head(40)
    
    # On filtre le dataset
    df = df[df['job_raw'].isin(top_jobs_raw.index) & df['location_raw'].isin(top_locs_raw.index)]
    
    # On garde une trace des labels pour le frontend
    job_map = {to_slug(j): j for j in top_jobs_raw.index}
    loc_map = {to_slug(l): l for l in top_locs_raw.index}
    
    # Colonnes par défaut
    df['education'] = 'university_degree'
    df['contract_type'] = 'full_time'
    df['sector'] = 'tech'
    df['skills_count'] = 3
    
    # On ne garde que les slugs pour l'entraînement
    df_final = df[['job', 'experience', 'salary', 'location', 'education', 'contract_type', 'sector', 'skills_count']]
    df_final.to_csv(FINAL_CSV, index=False)
    
    print(f"   ✓ Dataset sauvegardé ({len(df_final)} lignes).")
    return job_map, loc_map

def update_frontend(job_map, loc_map):
    print(f"🎨 Mise à jour de {OPTIONS_TS}...")
    
    content = "// DONNÉES RÉELLES (IT Salary Survey EU 2020)\n"
    content += "import { SelectOption } from '../types';\n\n"
    
    content += "export const JOB_TITLES: SelectOption[] = [\n"
    for slug in sorted(job_map.keys()):
        content += f"  {{ value: '{slug}', label: \"💻 {job_map[slug]}\" }},\n"
    content += "];\n\n"
    
    content += "export const EDUCATION_LEVELS: SelectOption[] = [\n"
    content += "  { value: 'university_degree', label: '🎓 University Degree' },\n"
    content += "];\n\n"
    
    content += "export const LOCATIONS: SelectOption[] = [\n"
    for slug in sorted(loc_map.keys()):
        content += f"  {{ value: '{slug}', label: \"📍 {loc_map[slug]}\" }},\n"
    content += "];\n\n"
    
    content += "export const CONTRACT_TYPES: SelectOption[] = [{ value: 'full_time', label: '🏢 Full-time' }];\n"
    content += "export const SECTORS: SelectOption[] = [{ value: 'tech', label: '💻 Tech' }];\n"
    content += "export const SKILLS_LIST: string[] = ['Software Development'];\n"
    
    with open(OPTIONS_TS, "w", encoding="utf-8") as f:
        f.write(content)

if __name__ == "__main__":
    job_map, loc_map = download_and_process()
    update_frontend(job_map, loc_map)
    print("\n👉 Relancez : python train.py")
