// ============================================================
// TYPES & INTERFACES — SalaryAI
// ============================================================
// Ce fichier centralise tous les types TypeScript utilisés
// dans l'application. Bonne pratique : un seul endroit pour
// définir vos contrats de données.
// ============================================================

/**
 * Données saisies par l'utilisateur dans le formulaire
 */
export interface PredictionForm {
  experience: number;
  jobTitle: string;
  education: string;
  location: string;
  contractType: string;
  sector: string;
  skills: string[];
}

/**
 * Réponse retournée par l'API backend
 */
export interface PredictionResult {
  predicted_salary: number;
  salary_min: number;
  salary_max: number;
  currency: string;
  confidence: number;
  similar_profiles: SimilarProfile[];
  market_insights: MarketInsight[];
  /** Indique si la prédiction vient du vrai modèle ML (api) ou du moteur local (local) */
  source?: 'api' | 'local';
}

/**
 * Profil similaire pour la comparaison
 */
export interface SimilarProfile {
  profile: string;
  salary: number;
  experience: number;
}

/**
 * Insight marché
 */
export interface MarketInsight {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'stable';
}

/**
 * Options pour les selects du formulaire
 */
export interface SelectOption {
  value: string;
  label: string;
  icon?: string;
}

/**
 * État global de la prédiction
 */
export type PredictionStatus = 'idle' | 'loading' | 'success' | 'error';
