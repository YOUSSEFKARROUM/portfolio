// Tout le contenu du portfolio, séparé du design.
// Modifier un texte ici suffit : la 3D et la vue simple se mettent à jour.

export const profile = {
  name: 'Youssef Ait Karroum',
  first: 'Youssef',
  last: 'Ait Karroum',
  tagline: 'AI × Cybersecurity Engineering student',
  signature:
    'Je construis des systèmes IA de bout en bout — et je les attaque pour les rendre plus solides.',
  location: 'Casablanca, MA · remote',
  school: 'ENSA Béni Mellal · IACS',
  email: 'youssefaitkarroum.pro@gmail.com',
  github: 'https://github.com/YOUSSEFKARROUM',
  linkedin: 'https://ma.linkedin.com/in/youssef-ait-karroum-579304268',
  photo: 'assets/youssef.jpg',
}

export const recon = [
  { t: '┌─[youssef@atlas]─[~/recon]', c: 'mute' },
  { t: '└─$ ./scan_profile.sh --target "Youssef Ait Karroum"', c: 'green' },
  { t: '[+] Établissement .... ENSA Béni Mellal · IACS · 2026', c: 'text' },
  { t: '[+] Base opérationnelle .... Casablanca, MA (remote)', c: 'gold' },
  { t: '[+] Ports ouverts :', c: 'text' },
  { t: '    22/tcp   ssh    Active Directory · Pentesting', c: 'violet' },
  { t: '    443/tcp  https  RAG · NLP · Transformers', c: 'violet' },
  { t: '    8080/tcp http   Computer Vision · Full-Stack', c: 'violet' },
  { t: '[+] Vulnérabilités .... 0 critique (systèmes durcis)', c: 'text' },
  { t: '[+] Vulnerability found: refuses to stop learning.', c: 'green' },
]

export const about = {
  text: [
    'Profil hybride entre sécurité offensive (pentesting Active Directory, CTF, exploitation web) et ingénierie IA (NLP & transformers, pipelines RAG, computer vision), soudé par du développement full-stack et des systèmes bas niveau.',
    'Cette double compétence est un choix : les systèmes IA les plus intéressants à construire sont aussi les plus intéressants à attaquer — prompt injection, sécurité MCP, IA offensive.',
  ],
  modules: [
    { tag: 'AI', title: 'Ingénierie IA', desc: 'NLP · RAG · Transformers · Computer Vision', color: '#8B84FF' },
    { tag: 'SEC', title: 'Sécurité offensive', desc: 'Active Directory · Web · IA offensive · DFIR', color: '#5BE3A9' },
    { tag: 'SYS', title: 'Systèmes & full-stack', desc: 'MERN · OR-Tools · Linux · DevOps', color: '#E8C48A' },
  ],
}

// wing: 'ai' | 'cyber' | 'sys'  ·  flagship: projet phare
// tags : concepts partagés, ils relient les projets dans le graphe de l'app Projets
export const projects = [
  {
    id: 'piclearn', wing: 'ai', flagship: true, short: 'PicLearn',
    tags: ['LLM', 'RAG', 'OCR', 'API Python', 'Mobile'],
    meta: 'PFA · soutenu mai 2026',
    title: 'PicLearn — Assistant académique IA',
    desc: "Application mobile qui transforme des photos de cours en résumés, quiz et flashcards intelligentes. Pipeline complet : OCR (PaddleOCR), RAG avec ChromaDB, LLM et révision espacée via l'algorithme SM-2. Architecture sécurisée par JWT.",
    stack: ['React Native', 'FastAPI', 'MongoDB', 'ChromaDB', 'RAG', 'PaddleOCR', 'SM-2'],
    points: ['Photo → résumé structuré', 'Quiz & flashcards auto', 'Révision espacée SM-2', 'Auth JWT sécurisée'],
  },
  {
    id: 'photoevent', wing: 'ai', flagship: true, short: 'PhotoEvent-AI',
    tags: ['Computer Vision', 'Biométrie', 'Chiffrement', 'RGPD', 'Full-stack JS'],
    meta: 'Computer Vision · en production — Stage BEYONDCOM (juil–août 2025)',
    title: 'PhotoEvent-AI — Gestion photo événementielle intelligente',
    desc: "Plateforme de reconnaissance faciale pour la gestion photo événementielle, développée pour BEYONDCOM (événements MICE). Architecture full-stack MERN + microservice Python. Double stack IA : Node.js (face-api.js, SSD MobileNet v1, embeddings 128D) pour la vitesse, Python (YOLOv8, ArcFace R100, embeddings 512D) pour la précision maximale. Interfaces organisateur, participant et admin. Sécurité : chiffrement AES-256 des données biométriques, consentement RGPD avec droit à l'oubli, stockage Cloudinary.",
    stack: ['YOLOv8', 'ArcFace R100', 'MERN', 'face-api.js', 'AES-256', 'RGPD', 'Cloudinary'],
    points: ['93,2% précision moyenne (97,5% optimal)', '< 3s / photo traitée', 'SUS 84/100', 'Double stack : vitesse + précision'],
  },
  {
    id: 'bert', wing: 'ai', short: 'BERT · RACE',
    tags: ['NLP', 'Deep Learning', 'RAG'],
    meta: 'NLP · Transformers',
    title: 'Classification BERT — RACE',
    desc: "Fine-tuning de BERT pour la compréhension de lecture (QCM) sur le corpus RACE — 27k passages, 100k questions. Pipeline PyTorch + Hugging Face de la tokenisation à l'analyse d'erreurs.",
    stack: ['BERT', 'PyTorch', 'Hugging Face'],
    points: ['71,2% accuracy · hasard 25%'],
  },
  {
    id: 'elma', wing: 'ai', short: 'ELMA',
    tags: ['LLM', 'Edge AI', 'IAM', 'API Python'],
    meta: 'Assistant campus · Edge AI',
    title: 'ELMA — Assistant IA de campus',
    desc: 'Assistant IA génératif exécuté en local (edge-first) pour un campus intelligent : résumés de cours, réponses aux étudiants, mode dégradé hors-ligne. Architecture Edge/Fog/Cloud.',
    stack: ['Gemma/Ollama', 'FastAPI', 'Keycloak', 'Edge AI'],
    points: ['latence < 200 ms'],
  },
  {
    id: 'signes', wing: 'ai', short: 'Signes → Audio',
    tags: ['Computer Vision', 'Deep Learning', 'Edge AI', 'Mobile'],
    meta: 'Deep Learning · impact social',
    title: 'Langue des signes → Audio',
    desc: 'Traduction temps réel de la langue des signes en voix : landmarks MediaPipe, architectures CNN / CNN-LSTM / Transformers, synthèse vocale gTTS, déploiement Streamlit + TensorFlow Lite.',
    stack: ['MediaPipe', 'CNN/Transformers', 'gTTS', 'TF Lite'],
    points: [],
  },
  {
    id: 'honeypot', wing: 'cyber', short: 'Honeypot',
    tags: ['Réseau', 'Détection', 'Docker'],
    meta: 'Sécurité défensive · réseau',
    title: "Honeypot de détection d'intrusions",
    desc: "Système de honeypot simulant des services vulnérables dockerisés (Telnet, FTP, HTTP) pour attirer, détecter et analyser les attaques automatisées sur un réseau. Capture d'attaques réelles en temps réel avec logging complet et exports compatibles SIEM.",
    stack: ['Python', 'Socket / Flask', 'Docker', 'Wireshark', 'SIEM'],
    points: ['< 200ms capture · 100% sessions loggées'],
  },
  {
    id: 'factures', wing: 'cyber', short: 'Extracteur',
    tags: ['LLM', 'OCR', 'Automatisation'],
    meta: 'Automatisation · LLM · OCR',
    title: 'Extracteur intelligent de factures',
    desc: "Pipeline no-code d'extraction automatique de données depuis des factures (PDF, images). Orchestration n8n avec GPT-4o pour l'analyse, OCR pour la lecture, structuration dans Google Sheets et notifications Telegram en temps réel.",
    stack: ['n8n', 'GPT-4o', 'OCR', 'Google Sheets', 'Telegram'],
    points: ['zéro saisie manuelle · structuration < 30s'],
  },
  {
    id: 'dfir', wing: 'cyber', short: 'DFIR Linux',
    tags: ['Détection', 'Linux', 'DFIR'],
    meta: 'Forensics · DFIR',
    title: 'Détection de compromission Linux',
    desc: "Simulation complète attaque → réponse à incident sur serveur Linux : hardening, journalisation auditd, bruteforce SSH (Hydra), analyse d'IOC, reconstitution de chronologie et éradication de la persistance.",
    stack: ['Linux Hardening', 'auditd', 'Hydra', 'DFIR', 'IOC'],
    points: [],
  },
  {
    id: 'rgpd', wing: 'cyber', short: 'IA & RGPD',
    tags: ['RGPD', 'IA responsable', 'API Python'],
    meta: 'Éthique & droit du numérique',
    title: 'Système IA conforme RGPD / AI Act',
    desc: 'Cadre juridique et technique de bout en bout pour un assistant IA universitaire : analyse RGPD, base légale, AIPD, classification AI Act (UE 2024/1689), matrice RACI, audit de fairness et prototype Flask. Ancré dans le droit marocain (loi 09-08, CNDP).',
    stack: ['RGPD', 'EU AI Act', 'Loi 09-08', 'AIPD', 'Flask'],
    points: [],
  },
  {
    id: 'lexi', wing: 'cyber', short: 'LEXI',
    tags: ['LLM', 'NLP', 'Automatisation', 'IA responsable'],
    meta: 'LLM · no-code',
    title: 'LEXI — Assistant juridique Telegram',
    desc: 'Chatbot qui rend le Code du Travail marocain (Loi 65-99) accessible à tous. Orchestration n8n + Llama 3.3 70B via Groq, 30+ articles encodés, réponses structurées avec sanctions et conseils. Multilingue FR / AR / darija.',
    stack: ['n8n', 'Groq', 'Llama 3.3 70B', 'Telegram'],
    points: [],
  },
  {
    id: 'nas', wing: 'cyber', short: 'NAS Android',
    tags: ['Réseau', 'Linux', 'API Python', 'Mobile'],
    meta: 'Réseau · tunneling',
    title: 'NAS mobile sur Android',
    desc: "Transformation d'un smartphone Android en serveur de stockage réseau (NAS) : serveur Flask sous Termux, interface web Tailwind, accès Internet sécurisé via tunnel Ngrok (Pyngrok) — sans root.",
    stack: ['Flask', 'Termux', 'Ngrok', 'Android'],
    points: [],
  },
  {
    id: 'najda', wing: 'sys', flagship: true, short: 'NAJDA',
    tags: ['IAM', 'Chiffrement', 'Optimisation', 'Full-stack JS', 'Docker'],
    meta: 'Optimisation · humanitaire · sécurité IAM',
    title: 'NAJDA — Plateforme sécurisée de gestion de crise',
    desc: "Plateforme d'optimisation logistique humanitaire ET système IAM complet. Volet sécurité : SSO Keycloak, RBAC strict, JWT inter-services, chiffrement TLS + AES-256 au repos, conformité et non-répudiation de 100% des actions. Volet IA : moteur d'optimisation AHP → TOPSIS → VRP couvrant 35 douars de la région Béni Mellal-Khénifra.",
    stack: ['OR-Tools', 'AHP/TOPSIS', 'VRP', 'Keycloak', 'JWT', 'AES-256', 'RBAC', 'MERN'],
    points: ['+62% vs. baseline aléatoire', '35 douars couverts', '100% actions non-répudiées', 'SSO Keycloak + RBAC strict'],
  },
  {
    id: 'cvmaker', wing: 'sys', flagship: true, short: 'CV Maker',
    tags: ['LLM', 'Full-stack JS', 'SaaS'],
    meta: 'SaaS · en production',
    title: 'CV Maker',
    desc: 'Application web de création de CV avec persistance Supabase, suite de 8 fonctionnalités IA (backend Express + SDK Anthropic), paiement par virement bancaire marocain et dashboard admin.',
    stack: ['React 18', 'Vite', 'Supabase', 'Express', 'Claude API'],
    points: ['8 fonctionnalités IA (Claude API)', 'Paiement virement bancaire marocain', 'Dashboard admin complet', 'Persistance Supabase'],
  },
]

export const wings = {
  ai: { label: 'IA & Machine Learning', color: '#8B84FF' },
  cyber: { label: 'Cybersécurité · Conformité · IA responsable', color: '#5BE3A9' },
  sys: { label: 'Systèmes · Optimisation · Full-Stack', color: '#E8C48A' },
}

// h : hauteur du podium en 3D (0..1), plus c'est haut mieux c'est classé
export const ctf = [
  { rank: '1ère', event: "CSIA CTF'26", detail: 'classement individuel, 12 450 pts · équipe L3ALAMIYA : 2ème ex-aequo', year: '2026', h: 1 },
  { rank: 'Qualifié', event: 'MACC 2026', detail: 'DGSSI — AD multi-forêt, IA offensive, DFIR/Splunk', year: '2026', h: 0.8 },
  { rank: '3e', event: 'Moroccan TSP Competition', detail: 'catégorie Communes, 1 503 communes (LKH-3, OR-Tools)', year: '2026', h: 0.85 },
  { rank: 'Top 8.5%', event: 'HeroCTF', detail: '89e/1052 équipes (Legends) — Web/Pwn/Rev/Crypto/Forensics', year: '2025', h: 0.7 },
  { rank: '74e/384', event: "Jeanne d'Hack CTF", detail: '49e division étudiante — Web/OSINT/Pwn/Rev/Crypto', year: '2025', h: 0.5 },
  { rank: '1337/42', event: 'AKASEC CTF', detail: '', year: '2025', h: 0.45 },
  { rank: '7e', event: 'CTF Faculté des Sciences Tétouan', detail: '1ère édition, labs SecDojo — équipe L3ALAMIYA', year: '2026', h: 0.65 },
]

export const timeline = [
  {
    group: 'Expériences professionnelles',
    items: [
      { date: 'Juil–Sept 2026', title: 'Stagiaire Cybersécurité — CMRPI', text: "Centre Marocain de Recherches Polytechniques et d'Innovation (remote). Stage de fin d'année cybersécurité." },
      { date: 'Juil–Août 2025', title: 'Stagiaire IA & Développement Web — BEYONDCOM', text: 'Casablanca. Développement de PhotoEvent-AI : plateforme de reconnaissance faciale événementielle en production (YOLOv8, ArcFace, MERN).' },
      { date: 'Août 2024', title: 'Stagiaire — Barid Bank', text: "Casablanca. Observation des activités d'agence bancaire, initiation aux procédures et service client." },
    ],
  },
  {
    group: 'Activités & engagement',
    items: [
      { date: '2025 – présent', title: 'Président — Club QUARK (fondé en 2020)', text: "ENSA Béni Mellal. Club de référence en astronomie, sciences et événementiel. 50+ membres, bureau de 8 pôles. Organisation de Beyond The Horizon (observation astronomique à Oukaïmden), Microsoft Tech Day (5 éditions, avec Morocco Microsoft Community), Open Air Cinema, formations CTF. Lancement du Quark Astro-Fest — premier festival d'astronomie de la région." },
      { date: '2024 – présent', title: 'Co-fondateur — No Internet', text: 'Concept de voyages nature axé sur la déconnexion digitale : escapades montagne dans le Haut Atlas où les participants coupent téléphone et réseaux. 3 éditions organisées, dont Imsefrane – Zaouiat Ahansal (alt. 1 868 m) — randonnée, soirée traditionnelle Ahwach, bivouac sous tentes.' },
      { date: 'Août 2024 – présent', title: "Fondateur — l'FunGame", text: '50+ étudiants & professionnels par mois. Networking actif & croissant.' },
      { date: 'Juil 2024', title: 'Volontaire — Hôpital public (Programme Motatawi3)', text: 'Casablanca. Accueil et orientation des patients, assistance administrative aux équipes médicales.' },
    ],
  },
  {
    group: 'Formation',
    items: [
      { date: 'Sept 2025 – Présent', title: '2ème Année Cycle Ingénieur — Cybersécurité & IA (IACS)', text: 'ENSA Béni Mellal, Université Sultan Moulay Slimane' },
      { date: 'Sept 2024 – Juin 2025', title: '1ère Année Cycle Ingénieur — IACS', text: '' },
      { date: 'Sept 2022 – Juin 2024', title: 'Cycle Préparatoire Intégré — ENSA Béni Mellal', text: '' },
      { date: 'Sept 2021 – Juin 2022', title: 'Baccalauréat Scientifique BIOF — Lycée Chawki, Casablanca', text: '' },
    ],
  },
]

export const skills = [
  {
    group: 'Offensive Security', color: '#5BE3A9',
    items: ['Pentesting Active Directory (RBCD, S4U2Proxy, trusts)', 'Web exploitation & Burp Suite', 'Nmap, Wireshark, forensics & DFIR (Splunk)', 'Sécurité IA : prompt injection, MCP security', 'Hardening Linux, IAM (Keycloak, JWT, RBAC)', 'Honeypot · SIEM'],
    words: ['Active Directory', 'Burp Suite', 'Nmap', 'Wireshark', 'Splunk', 'DFIR', 'Prompt injection', 'MCP security', 'Keycloak', 'JWT', 'RBAC', 'SIEM'],
  },
  {
    group: 'IA & Data', color: '#8B84FF',
    items: ['NLP & transformers (BERT, fine-tuning, Hugging Face)', 'Pipelines RAG (ChromaDB), LLM : Claude, GPT-4o, Gemma/Ollama', 'Computer vision : YOLOv8, ArcFace, OpenCV, OCR', 'Optimisation : OR-Tools, LKH-3, AHP/TOPSIS, VRP', 'PyTorch, TensorFlow, R / Tidymodels'],
    words: ['BERT', 'Hugging Face', 'RAG', 'ChromaDB', 'Claude', 'GPT-4o', 'Ollama', 'YOLOv8', 'ArcFace', 'OpenCV', 'OR-Tools', 'PyTorch', 'TensorFlow'],
  },
  {
    group: 'Full-Stack & Systèmes', color: '#E8C48A',
    items: ['React / React Native, MERN, Vite', 'FastAPI, Flask, Express, Node.js', 'MongoDB, Supabase, ChromaDB', 'Linux, Termux, Ngrok, n8n, Docker, CI/CD', 'Redis, Cloudinary', 'LaTeX, rédaction technique & juridique FR/EN'],
    words: ['React', 'React Native', 'FastAPI', 'Flask', 'Node.js', 'MongoDB', 'Supabase', 'Docker', 'Linux', 'n8n', 'Redis', 'CI/CD'],
  },
]

export const languages = 'Arabe (natif) · Français (courant) · Anglais (technique)'

// Ordre des « lieux » : chaque section du DOM correspond à une station 3D.
export const stations = [
  { id: 'top', label: 'entrée' },
  { id: 'apropos', label: 'noyau' },
  { id: 'projets', label: 'serveurs' },
  { id: 'ctf', label: 'trophées' },
  { id: 'parcours', label: 'route' },
  { id: 'competences', label: 'constellation' },
  { id: 'contact', label: 'terminal' },
]
