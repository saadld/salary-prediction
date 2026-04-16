// ============================================================
// DONNÉES — Options des formulaires
// ============================================================
// Centralisation des données statiques : postes, éducations,
// localisations. En production, ces données viendraient d'une
// API ou d'une base de données.
// ============================================================

import { SelectOption } from '../types';

export const JOB_TITLES: SelectOption[] = [
  { value: 'software_engineer', label: '💻 Software Engineer' },
  { value: 'senior_software_engineer', label: '🚀 Senior Software Engineer' },
  { value: 'data_scientist', label: '🔬 Data Scientist' },
  { value: 'data_analyst', label: '📊 Data Analyst' },
  { value: 'machine_learning_engineer', label: '🤖 Machine Learning Engineer' },
  { value: 'devops_engineer', label: '⚙️ DevOps Engineer' },
  { value: 'cloud_architect', label: '☁️ Cloud Architect' },
  { value: 'frontend_developer', label: '🎨 Frontend Developer' },
  { value: 'backend_developer', label: '🔧 Backend Developer' },
  { value: 'fullstack_developer', label: '🌐 Full Stack Developer' },
  { value: 'product_manager', label: '📋 Product Manager' },
  { value: 'project_manager', label: '📌 Project Manager' },
  { value: 'ux_designer', label: '🎭 UX Designer' },
  { value: 'cybersecurity_engineer', label: '🔒 Cybersecurity Engineer' },
  { value: 'blockchain_developer', label: '⛓️ Blockchain Developer' },
  { value: 'mobile_developer', label: '📱 Mobile Developer' },
  { value: 'data_engineer', label: '🏗️ Data Engineer' },
  { value: 'solutions_architect', label: '🏛️ Solutions Architect' },
  { value: 'qa_engineer', label: '🧪 QA Engineer' },
  { value: 'ai_engineer', label: '🧠 AI Engineer' },
];

export const EDUCATION_LEVELS: SelectOption[] = [
  { value: 'high_school', label: '🎓 Baccalauréat / High School' },
  { value: 'associate', label: '📚 BTS / Associate Degree' },
  { value: 'bachelor', label: '🎓 Licence / Bachelor\'s Degree' },
  { value: 'master', label: '🎓 Master / Master\'s Degree' },
  { value: 'mba', label: '💼 MBA' },
  { value: 'phd', label: '🔬 Doctorat / PhD' },
  { value: 'bootcamp', label: '⚡ Bootcamp / Formation intensive' },
  { value: 'self_taught', label: '📖 Autodidacte / Self-taught' },
];

export const LOCATIONS: SelectOption[] = [
  // 🇫🇷 France
  { value: 'paris_fr', label: '🇫🇷 Paris, France' },
  { value: 'lyon_fr', label: '🇫🇷 Lyon, France' },
  { value: 'bordeaux_fr', label: '🇫🇷 Bordeaux, France' },
  { value: 'toulouse_fr', label: '🇫🇷 Toulouse, France' },
  { value: 'marseille_fr', label: '🇫🇷 Marseille, France' },
  // 🇺🇸 États-Unis
  { value: 'san_francisco_us', label: '🇺🇸 San Francisco, USA' },
  { value: 'new_york_us', label: '🇺🇸 New York, USA' },
  { value: 'seattle_us', label: '🇺🇸 Seattle, USA' },
  { value: 'austin_us', label: '🇺🇸 Austin, USA' },
  { value: 'boston_us', label: '🇺🇸 Boston, USA' },
  // 🇬🇧 Royaume-Uni
  { value: 'london_uk', label: '🇬🇧 London, UK' },
  { value: 'manchester_uk', label: '🇬🇧 Manchester, UK' },
  { value: 'edinburgh_uk', label: '🇬🇧 Edinburgh, UK' },
  // 🇩🇪 Allemagne
  { value: 'berlin_de', label: '🇩🇪 Berlin, Germany' },
  { value: 'munich_de', label: '🇩🇪 Munich, Germany' },
  { value: 'hamburg_de', label: '🇩🇪 Hamburg, Germany' },
  // 🇨🇭 Suisse
  { value: 'zurich_ch', label: '🇨🇭 Zurich, Switzerland' },
  { value: 'geneva_ch', label: '🇨🇭 Geneva, Switzerland' },
  // 🇨🇦 Canada
  { value: 'toronto_ca', label: '🇨🇦 Toronto, Canada' },
  { value: 'vancouver_ca', label: '🇨🇦 Vancouver, Canada' },
  { value: 'montreal_ca', label: '🇨🇦 Montréal, Canada' },
  // 🇳🇱 Pays-Bas
  { value: 'amsterdam_nl', label: '🇳🇱 Amsterdam, Netherlands' },
  // 🇸🇬 Singapour
  { value: 'singapore_sg', label: '🇸🇬 Singapore' },
  // 🇦🇺 Australie
  { value: 'sydney_au', label: '🇦🇺 Sydney, Australia' },
  { value: 'melbourne_au', label: '🇦🇺 Melbourne, Australia' },
  // 🇦🇪 Émirats
  { value: 'dubai_ae', label: '🇦🇪 Dubai, UAE' },
  // 🇮🇳 Inde
  { value: 'bangalore_in', label: '🇮🇳 Bangalore, India' },
  { value: 'mumbai_in', label: '🇮🇳 Mumbai, India' },
  // 🇯🇵 Japon
  { value: 'tokyo_jp', label: '🇯🇵 Tokyo, Japan' },
  // 🌍 Remote
  { value: 'remote_world', label: '🌍 Remote / Télétravail (Mondial)' },
  { value: 'remote_eu', label: '🇪🇺 Remote / Europe' },
  { value: 'remote_us', label: '🌎 Remote / US' },
];

export const CONTRACT_TYPES: SelectOption[] = [
  { value: 'full_time', label: '🏢 CDI / Full-time' },
  { value: 'part_time', label: '⏰ Temps partiel / Part-time' },
  { value: 'freelance', label: '🧩 Freelance / Consultant' },
  { value: 'internship', label: '🎒 Stage / Internship' },
  { value: 'contract', label: '📄 CDD / Fixed-term Contract' },
];

export const SECTORS: SelectOption[] = [
  { value: 'tech', label: '💻 Tech / Software' },
  { value: 'finance', label: '💰 Finance / FinTech' },
  { value: 'healthcare', label: '🏥 Santé / Healthcare' },
  { value: 'ecommerce', label: '🛒 E-commerce / Retail' },
  { value: 'consulting', label: '🤝 Consulting' },
  { value: 'startup', label: '🚀 Startup' },
  { value: 'government', label: '🏛️ Public / Gouvernement' },
  { value: 'education', label: '🎓 Éducation / EdTech' },
  { value: 'gaming', label: '🎮 Gaming' },
  { value: 'media', label: '📺 Média / Divertissement' },
  { value: 'automotive', label: '🚗 Automobile / Mobilité' },
  { value: 'energy', label: '⚡ Énergie / GreenTech' },
];

export const SKILLS_LIST: string[] = [
  'Python', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'Java',
  'Go', 'Rust', 'C++', 'SQL', 'NoSQL', 'AWS', 'GCP', 'Azure',
  'Docker', 'Kubernetes', 'Machine Learning', 'Deep Learning',
  'TensorFlow', 'PyTorch', 'Spark', 'Kafka', 'GraphQL', 'REST API',
  'Microservices', 'CI/CD', 'Git', 'Linux', 'Agile / Scrum',
];
