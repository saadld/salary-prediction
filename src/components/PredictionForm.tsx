// ============================================================
// COMPOSANT — Formulaire de Prédiction
// ============================================================
// Formulaire principal où l'utilisateur saisit ses données.
// Chaque champ correspond à une "feature" du modèle ML.
//
// En production : les données sont envoyées à POST /predict
// Ici : elles sont traitées par le moteur JS local.
// ============================================================

import { useState } from 'react';
import {
  Briefcase, GraduationCap, MapPin, Clock, Building2,
  Code, ChevronDown, Send, RotateCcw, Info
} from 'lucide-react';
import { PredictionForm as FormType } from '../types';
import {
  JOB_TITLES, EDUCATION_LEVELS, LOCATIONS,
  CONTRACT_TYPES, SECTORS, SKILLS_LIST
} from '../data/options';

interface Props {
  onSubmit: (data: FormType) => void;
  isLoading: boolean;
  apiMode?: 'api' | 'local' | null;
}

// Valeurs par défaut du formulaire
const DEFAULT_FORM: FormType = {
  experience: 3,
  jobTitle: '',
  education: '',
  location: '',
  contractType: 'full_time',
  sector: 'tech',
  skills: [],
};

export default function PredictionForm({ onSubmit, isLoading, apiMode }: Props) {
  const [form, setForm] = useState<FormType>(DEFAULT_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormType, string>>>({});

  // ── Validation des champs obligatoires ──
  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormType, string>> = {};
    if (!form.jobTitle) newErrors.jobTitle = 'Le poste est requis';
    if (!form.education) newErrors.education = 'Le niveau d\'éducation est requis';
    if (!form.location) newErrors.location = 'La localisation est requise';
    if (form.experience < 0) newErrors.experience = 'L\'expérience doit être positive';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  const handleReset = () => {
    setForm(DEFAULT_FORM);
    setErrors({});
  };

  const toggleSkill = (skill: string) => {
    setForm(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  // ── Composant Select réutilisable ──
  const SelectField = ({
    label, icon: Icon, name, options, placeholder, required = false
  }: {
    label: string;
    icon: React.ElementType;
    name: keyof FormType;
    options: { value: string; label: string }[];
    placeholder: string;
    required?: boolean;
  }) => (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
        <Icon className="h-4 w-4 text-violet-400" />
        {label}
        {required && <span className="text-red-400">*</span>}
      </label>
      <div className="relative">
        <select
          value={form[name] as string}
          onChange={(e) => {
            setForm(prev => ({ ...prev, [name]: e.target.value }));
            if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
          }}
          className={`w-full appearance-none rounded-xl border bg-slate-800/50 px-4 py-3 pr-10 text-sm text-white
            transition-all outline-none focus:ring-2
            ${errors[name]
              ? 'border-red-500/50 focus:ring-red-500/30'
              : 'border-white/10 focus:border-violet-500/50 focus:ring-violet-500/20'
            }`}
        >
          <option value="" disabled className="text-slate-500">{placeholder}</option>
          {options.map(opt => (
            <option key={opt.value} value={opt.value} className="bg-slate-800">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>
      {errors[name] && (
        <p className="flex items-center gap-1 text-xs text-red-400">
          <Info className="h-3 w-3" /> {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* ══ SECTION 1 : Informations principales ══ */}
      <div className="rounded-2xl border border-white/5 bg-slate-800/30 p-6 backdrop-blur-sm">
        <h3 className="mb-5 flex items-center gap-2 text-base font-semibold text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/20 text-xs text-violet-400">1</span>
          Informations professionnelles
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          {/* ── Expérience ── */}
          <div className="space-y-2 sm:col-span-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Clock className="h-4 w-4 text-violet-400" />
              Années d&apos;expérience
              <span className="ml-auto rounded-lg bg-violet-500/20 px-2 py-0.5 text-xs font-bold text-violet-300">
                {form.experience} an{form.experience > 1 ? 's' : ''}
              </span>
            </label>
            <div className="relative pt-1">
              <input
                type="range"
                min="0"
                max="30"
                step="1"
                value={form.experience}
                onChange={(e) => setForm(prev => ({ ...prev, experience: parseInt(e.target.value) }))}
                className="w-full accent-violet-500"
                style={{
                  background: `linear-gradient(to right, rgb(139 92 246) 0%, rgb(139 92 246) ${(form.experience / 30) * 100}%, rgb(51 65 85) ${(form.experience / 30) * 100}%, rgb(51 65 85) 100%)`
                }}
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500">
                <span>0 an (Junior)</span>
                <span>15 ans (Senior)</span>
                <span>30 ans (Expert)</span>
              </div>
            </div>
          </div>

          {/* ── Poste ── */}
          <SelectField
            label="Poste / Titre"
            icon={Briefcase}
            name="jobTitle"
            options={JOB_TITLES}
            placeholder="Sélectionner un poste..."
            required
          />

          {/* ── Éducation ── */}
          <SelectField
            label="Niveau d'éducation"
            icon={GraduationCap}
            name="education"
            options={EDUCATION_LEVELS}
            placeholder="Sélectionner..."
            required
          />
        </div>
      </div>

      {/* ══ SECTION 2 : Localisation & Contexte ══ */}
      <div className="rounded-2xl border border-white/5 bg-slate-800/30 p-6 backdrop-blur-sm">
        <h3 className="mb-5 flex items-center gap-2 text-base font-semibold text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs text-cyan-400">2</span>
          Localisation & Contexte
        </h3>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* ── Localisation ── */}
          <SelectField
            label="Localisation"
            icon={MapPin}
            name="location"
            options={LOCATIONS}
            placeholder="Ville / Pays..."
            required
          />

          {/* ── Type de contrat ── */}
          <SelectField
            label="Type de contrat"
            icon={Briefcase}
            name="contractType"
            options={CONTRACT_TYPES}
            placeholder="Type de contrat..."
          />

          {/* ── Secteur ── */}
          <SelectField
            label="Secteur d'activité"
            icon={Building2}
            name="sector"
            options={SECTORS}
            placeholder="Secteur..."
          />
        </div>
      </div>

      {/* ══ SECTION 3 : Compétences ══ */}
      <div className="rounded-2xl border border-white/5 bg-slate-800/30 p-6 backdrop-blur-sm">
        <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-xs text-emerald-400">3</span>
          Compétences techniques
          <span className="ml-auto rounded-lg bg-slate-700 px-2 py-0.5 text-xs text-slate-400">
            {form.skills.length} sélectionnées
          </span>
        </h3>
        <p className="mb-4 text-xs text-slate-500">
          <Code className="inline h-3 w-3 mr-1" />
          Certaines compétences premium (Cloud, ML, etc.) augmentent le salaire estimé.
        </p>

        <div className="flex flex-wrap gap-2">
          {SKILLS_LIST.map((skill) => {
            const selected = form.skills.includes(skill);
            const isPremium = ['Machine Learning', 'Deep Learning', 'Kubernetes',
              'AWS', 'GCP', 'Azure', 'Rust', 'Go', 'Spark', 'Kafka'].includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all
                  ${selected
                    ? 'border-violet-500/50 bg-violet-500/20 text-violet-300 shadow-sm shadow-violet-500/20'
                    : 'border-white/10 bg-slate-700/50 text-slate-400 hover:border-white/20 hover:text-slate-300'
                  }`}
              >
                {skill}
                {isPremium && !selected && (
                  <span className="ml-1 text-amber-400">★</span>
                )}
                {isPremium && selected && (
                  <span className="ml-1 text-amber-300">★</span>
                )}
              </button>
            );
          })}
        </div>
        {form.skills.length > 0 && (
          <p className="mt-3 text-xs text-emerald-400">
            ✓ {form.skills.filter(s => ['Machine Learning', 'Deep Learning', 'Kubernetes',
              'AWS', 'GCP', 'Azure', 'Rust', 'Go', 'Spark', 'Kafka'].includes(s)).length} compétences premium → bonus appliqué
          </p>
        )}
      </div>

      {/* ══ Boutons d'action ══ */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={isLoading}
          className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 px-6 py-4
            text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all
            hover:from-violet-500 hover:to-cyan-500 hover:shadow-violet-500/40
            disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
        >
          {isLoading ? (
            <>
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Analyse en cours...
            </>
          ) : (
            <>
              <Send className="h-5 w-5" />
              Prédire mon salaire
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={isLoading}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-4
            text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white
            disabled:opacity-50 sm:w-auto"
        >
          <RotateCcw className="h-4 w-4" />
          Réinitialiser
        </button>
      </div>

      {/* Badge de statut API dynamique */}
      {apiMode === 'api' ? (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
          <span className="relative flex h-3 w-3 flex-shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
          </span>
          <p className="text-xs leading-relaxed text-emerald-300/90">
            <strong className="text-emerald-300">API connectée ✓</strong> — Prédiction générée par
            le vrai modèle ML{' '}
            (<code className="rounded bg-emerald-500/10 px-1 text-emerald-400">GradientBoosting</code>)
            via FastAPI + <code className="rounded bg-emerald-500/10 px-1 text-emerald-400">model.pkl</code>.
          </p>
        </div>
      ) : apiMode === 'local' ? (
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-400" />
          <p className="text-xs leading-relaxed text-amber-300/80">
            <strong className="text-amber-300">Mode local :</strong> Backend FastAPI non joignable.
            Lancez{' '}
            <code className="rounded bg-amber-500/10 px-1 text-amber-400">python -m uvicorn main:app --port 8000</code>
            {' '}dans le dossier <code className="rounded bg-amber-500/10 px-1 text-amber-400">backend/</code>.
          </p>
        </div>
      ) : (
        <div className="flex items-start gap-3 rounded-xl border border-slate-700/50 bg-slate-800/30 p-4">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-500" />
          <p className="text-xs leading-relaxed text-slate-500">
            Prédiction envoyée via{' '}
            <code className="rounded bg-slate-700/50 px-1 text-slate-400">POST /predict</code>
            {' '}→ FastAPI →{' '}
            <code className="rounded bg-slate-700/50 px-1 text-slate-400">model.pkl</code>.
            Repli automatique sur le moteur local si le backend est hors-ligne.
          </p>
        </div>
      )}
    </form>
  );
}
