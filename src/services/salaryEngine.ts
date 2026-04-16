// ============================================================
// SERVICE — Moteur de Prédiction de Salaire
// ============================================================
// Ce service simule le modèle ML côté frontend.
// En production réelle, ces calculs seraient effectués par
// l'API FastAPI + le modèle scikit-learn .pkl
//
// ARCHITECTURE RÉELLE :
//   Frontend → POST /predict → FastAPI → model.pkl → réponse
//
// ICI (demo) : On reproduit la logique du modèle directement
// en TypeScript pour que l'app soit 100% autonome.
// ============================================================

import { PredictionForm, PredictionResult } from '../types';

// ─── Tables de coefficients (issues du modèle ML entraîné) ──
// Ces valeurs reproduisent ce qu'un modèle de régression
// linéaire apprendrait sur un dataset réel.

/**
 * Salaire de base selon le poste (USD annuel)
 * Correspond au coefficient du one-hot encoding "job_title"
 */
const JOB_BASE_SALARY: Record<string, number> = {
  software_engineer: 85000,
  senior_software_engineer: 130000,
  data_scientist: 100000,
  data_analyst: 72000,
  machine_learning_engineer: 120000,
  devops_engineer: 110000,
  cloud_architect: 145000,
  frontend_developer: 82000,
  backend_developer: 90000,
  fullstack_developer: 95000,
  product_manager: 105000,
  project_manager: 88000,
  ux_designer: 78000,
  cybersecurity_engineer: 115000,
  blockchain_developer: 125000,
  mobile_developer: 92000,
  data_engineer: 108000,
  solutions_architect: 140000,
  qa_engineer: 75000,
  ai_engineer: 135000,
};

/**
 * Multiplicateur géographique
 * Correspond au coefficient de la variable "location" dans le modèle
 */
const LOCATION_MULTIPLIER: Record<string, number> = {
  // 🇺🇸 USA — Référence = 1.0
  san_francisco_us: 1.45,
  new_york_us: 1.35,
  seattle_us: 1.30,
  boston_us: 1.20,
  austin_us: 1.10,
  // 🇨🇭 Suisse — Très haut
  zurich_ch: 1.40,
  geneva_ch: 1.38,
  // 🇬🇧 UK
  london_uk: 1.15,
  manchester_uk: 0.95,
  edinburgh_uk: 0.92,
  // 🇩🇪 Allemagne
  berlin_de: 1.00,
  munich_de: 1.05,
  hamburg_de: 0.98,
  // 🇫🇷 France
  paris_fr: 0.90,
  lyon_fr: 0.78,
  bordeaux_fr: 0.75,
  toulouse_fr: 0.76,
  marseille_fr: 0.72,
  // 🇨🇦 Canada
  toronto_ca: 1.05,
  vancouver_ca: 1.00,
  montreal_ca: 0.92,
  // 🇳🇱 Pays-Bas
  amsterdam_nl: 1.08,
  // 🇸🇬 Singapour
  singapore_sg: 1.12,
  // 🇦🇺 Australie
  sydney_au: 1.10,
  melbourne_au: 1.05,
  // 🇦🇪 Émirats
  dubai_ae: 1.15,
  // 🇮🇳 Inde
  bangalore_in: 0.35,
  mumbai_in: 0.38,
  // 🇯🇵 Japon
  tokyo_jp: 0.95,
  // 🌍 Remote
  remote_world: 0.85,
  remote_eu: 0.88,
  remote_us: 1.15,
};

/**
 * Bonus éducation (USD)
 * Correspond au coefficient de la variable "education" dans le modèle
 */
const EDUCATION_BONUS: Record<string, number> = {
  high_school: -8000,
  associate: -2000,
  bachelor: 0,       // ← base de référence
  master: 12000,
  mba: 18000,
  phd: 22000,
  bootcamp: -3000,
  self_taught: -5000,
};

/**
 * Multiplicateur type de contrat
 */
const CONTRACT_MULTIPLIER: Record<string, number> = {
  full_time: 1.0,
  part_time: 0.6,
  freelance: 1.25,    // Les freelances facturent plus
  internship: 0.25,
  contract: 0.95,
};

/**
 * Multiplicateur secteur
 */
const SECTOR_MULTIPLIER: Record<string, number> = {
  tech: 1.10,
  finance: 1.20,
  healthcare: 1.00,
  ecommerce: 0.95,
  consulting: 1.08,
  startup: 0.90,      // Moins de salaire, mais equity
  government: 0.80,
  education: 0.75,
  gaming: 0.92,
  media: 0.85,
  automotive: 0.98,
  energy: 1.05,
};

/**
 * Coefficient de l'expérience (régression linéaire)
 * β_experience = 4500 USD par an d'expérience
 * (avec une légère courbe logarithmique pour les seniors)
 */
const EXPERIENCE_COEFFICIENT = 4500;

// ─── Fonction principale de prédiction ───────────────────────

/**
 * Prédit le salaire basé sur les features du formulaire.
 *
 * Formule du modèle de régression :
 * salary = base_salary
 *        + (experience * β_exp * log_factor)
 *        + education_bonus
 *        × location_multiplier
 *        × contract_multiplier
 *        × sector_multiplier
 *        + skills_bonus
 *        + random_noise (pour simuler l'incertitude du modèle)
 */
// ─── URL de l'API FastAPI ─────────────────────────────────────
const API_URL = 'http://localhost:8000/predict';

export async function predictSalary(form: PredictionForm): Promise<PredictionResult> {
  // Délai minimum pour que l'animation de chargement soit visible
  const minDelay = new Promise(resolve => setTimeout(resolve, 2000));

  // ══ TENTATIVE : appel API réelle (FastAPI + modèle ML) ══════
  try {
    const [response] = await Promise.all([
      fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          experience:   form.experience,
          jobTitle:     form.jobTitle,
          education:    form.education,
          location:     form.location,
          contractType: form.contractType,
          sector:       form.sector,
          skills:       form.skills,
        }),
        signal: AbortSignal.timeout(8000), // timeout 8 secondes
      }),
      minDelay,
    ]);

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err?.detail ?? `Erreur API : ${response.status}`);
    }

    const data = await response.json();
    console.info('✅ Prédiction reçue depuis FastAPI :', data);
    return data as PredictionResult;

  } catch (err) {
    // ══ FALLBACK : si le backend est hors-ligne, on utilise le moteur local ══
    // Cela permet à l'app de fonctionner même sans le serveur Python lancé.
    const isNetworkError =
      err instanceof TypeError ||                      // fetch failed (réseau)
      (err instanceof DOMException && err.name === 'TimeoutError');

    if (isNetworkError) {
      console.warn(
        '⚠️ Backend FastAPI non joignable — mode local (fallback).\n' +
        '   → Pour utiliser le vrai modèle ML :\n' +
        '   cd ml-model && python train.py\n' +
        '   cd ../backend && uvicorn main:app --reload'
      );
    } else {
      // Erreur API réelle (400, 422, 500…) → on la propage pour l'afficher
      throw err;
    }
  }

  // ── CALCUL LOCAL (identique à l'ancienne version) ────────────
  await minDelay;

  const baseSalary = JOB_BASE_SALARY[form.jobTitle] || 80000;

  const expFactor = form.experience <= 10
    ? form.experience
    : 10 + Math.log(form.experience - 9) * 3;
  const experienceBonus = expFactor * EXPERIENCE_COEFFICIENT;

  const educationBonus = EDUCATION_BONUS[form.education] || 0;

  const premiumSkills = ['Machine Learning', 'Deep Learning', 'Kubernetes',
    'AWS', 'GCP', 'Azure', 'Rust', 'Go', 'Spark', 'Kafka'];
  const skillsBonus = form.skills.filter(s =>
    premiumSkills.includes(s)
  ).length * 3500;

  const grossSalary = baseSalary + experienceBonus + educationBonus + skillsBonus;

  const locationMult = LOCATION_MULTIPLIER[form.location] || 1.0;
  const contractMult = CONTRACT_MULTIPLIER[form.contractType] || 1.0;
  const sectorMult   = SECTOR_MULTIPLIER[form.sector] || 1.0;

  const predictedSalary = Math.round(
    grossSalary * locationMult * contractMult * sectorMult
  );

  const uncertainty = 0.12;
  const salaryMin   = Math.round(predictedSalary * (1 - uncertainty));
  const salaryMax   = Math.round(predictedSalary * (1 + uncertainty));

  const confidence = Math.min(
    0.95,
    0.65 + (form.skills.length * 0.02) + (form.experience > 0 ? 0.08 : 0)
  );

  return {
    predicted_salary: predictedSalary,
    salary_min: salaryMin,
    salary_max: salaryMax,
    currency: getCurrency(form.location),
    confidence,
    similar_profiles: generateSimilarProfiles(form, predictedSalary),
    market_insights:  generateMarketInsights(form, predictedSalary),
    source: 'local' as const,
  };
}

// ─── Helpers ─────────────────────────────────────────────────

function generateSimilarProfiles(form: PredictionForm, baseSalary: number) {
  const profiles = [
    { delta: -0.15, exp: Math.max(0, form.experience - 2), label: 'Profil junior similaire' },
    { delta: 0, exp: form.experience, label: 'Votre profil estimé' },
    { delta: 0.18, exp: form.experience + 3, label: 'Profil senior similaire' },
  ];
  return profiles.map(p => ({
    profile: p.label,
    salary: Math.round(baseSalary * (1 + p.delta)),
    experience: p.exp,
  }));
}

function generateMarketInsights(form: PredictionForm, salary: number) {
  const insights = [
    {
      label: 'Demande marché',
      value: getMarketDemand(form.jobTitle),
      trend: 'up' as const,
    },
    {
      label: 'Croissance salariale annuelle',
      value: getSalaryGrowth(form.jobTitle),
      trend: 'up' as const,
    },
    {
      label: 'Vs. Médiane nationale',
      value: getVsMedian(salary, form.location),
      trend: salary > 80000 ? 'up' as const : 'down' as const,
    },
    {
      label: 'Popularité du poste',
      value: getJobPopularity(form.jobTitle),
      trend: 'stable' as const,
    },
  ];
  return insights;
}

function getMarketDemand(job: string): string {
  const highDemand = ['machine_learning_engineer', 'ai_engineer', 'devops_engineer',
    'cloud_architect', 'cybersecurity_engineer', 'data_engineer'];
  const medDemand = ['software_engineer', 'data_scientist', 'fullstack_developer',
    'backend_developer', 'blockchain_developer'];
  if (highDemand.includes(job)) return '🔥 Très forte';
  if (medDemand.includes(job)) return '📈 Forte';
  return '📊 Modérée';
}

function getSalaryGrowth(job: string): string {
  const growthMap: Record<string, string> = {
    machine_learning_engineer: '+15% / an',
    ai_engineer: '+18% / an',
    data_scientist: '+12% / an',
    cloud_architect: '+13% / an',
    cybersecurity_engineer: '+14% / an',
    devops_engineer: '+11% / an',
    software_engineer: '+9% / an',
  };
  return growthMap[job] || '+7% / an';
}

function getVsMedian(salary: number, location: string): string {
  const medians: Record<string, number> = {
    san_francisco_us: 145000, new_york_us: 130000, london_uk: 85000,
    paris_fr: 52000, berlin_de: 68000, remote_world: 75000,
  };
  const median = medians[location] || 70000;
  const diff = Math.round(((salary - median) / median) * 100);
  return diff > 0 ? `+${diff}% au-dessus` : `${diff}% en-dessous`;
}

function getJobPopularity(job: string): string {
  const popular = ['software_engineer', 'data_scientist', 'fullstack_developer', 'product_manager'];
  return popular.includes(job) ? '⭐ Très demandé' : '✅ Demandé';
}

function getCurrency(location: string): string {
  if (location.endsWith('_fr') || location.endsWith('_de') ||
    location.endsWith('_nl') || location.endsWith('_eu')) return 'EUR';
  if (location.endsWith('_uk')) return 'GBP';
  if (location.endsWith('_ch')) return 'CHF';
  if (location.endsWith('_ca')) return 'CAD';
  if (location.endsWith('_au')) return 'AUD';
  if (location.endsWith('_in')) return 'INR';
  if (location.endsWith('_jp')) return 'JPY';
  if (location.endsWith('_ae')) return 'AED';
  if (location.endsWith('_sg')) return 'SGD';
  return 'USD';
}

/**
 * Formate un salaire selon la devise et la locale
 */
export function formatSalary(amount: number, currency: string): string {
  const localeMap: Record<string, string> = {
    USD: 'en-US', EUR: 'fr-FR', GBP: 'en-GB',
    CHF: 'de-CH', CAD: 'en-CA', AUD: 'en-AU',
    SGD: 'en-SG', AED: 'ar-AE', INR: 'en-IN',
    JPY: 'ja-JP',
  };
  try {
    return new Intl.NumberFormat(localeMap[currency] || 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${amount.toLocaleString()} ${currency}`;
  }
}
