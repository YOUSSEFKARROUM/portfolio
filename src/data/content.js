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
  school: 'ENSA Béni Mellal · IACS · 3e année',
  availability: 'Stage PFE de 5 à 6 mois dès février 2027 · Maroc ou France',
  email: 'youssefaitkarroum.pro@gmail.com',
  github: 'https://github.com/YOUSSEFKARROUM',
  linkedin: 'https://ma.linkedin.com/in/youssef-ait-karroum-579304268',
  photo: 'assets/youssef.jpg',
}

export const recon = [
  { t: '┌─[youssef@atlas]─[~/recon]', c: 'mute' },
  { t: '└─$ ./scan_profile.sh --target "Youssef Ait Karroum"', c: 'green' },
  { t: '[+] Établissement .... ENSA Béni Mellal · IACS · 3e année', c: 'text' },
  { t: '[+] Base opérationnelle .... Casablanca, MA (remote)', c: 'gold' },
  { t: '[+] Ports ouverts :', c: 'text' },
  { t: '    22/tcp   ssh    Active Directory · Pentesting', c: 'violet' },
  { t: '    443/tcp  https  RAG · NLP · Transformers', c: 'violet' },
  { t: '    8080/tcp http   Computer Vision · Full-Stack', c: 'violet' },
  { t: '[+] Statut .... recherche stage PFE · février 2027', c: 'gold' },
  { t: '[+] Vulnérabilités .... 0 critique (systèmes durcis)', c: 'text' },
  { t: '[+] Vulnerability found: refuses to stop learning.', c: 'green' },
]

export const about = {
  text: [
    'Élève-ingénieur en 3e et dernière année du cycle IA & Cybersécurité à l\u2019ENSA Béni Mellal. Profil hybride entre sécurité (pentesting Active Directory, CTF, audit et GRC) et ingénierie IA (vision, NLP, RAG, agents), soudé par du développement full-stack mis en production.',
    'Cette double compétence est un choix : les systèmes IA les plus intéressants à construire sont aussi les plus intéressants à attaquer — prompt injection, sécurité MCP, IA offensive.',
    'Je cherche un stage PFE de 5 à 6 mois à partir de février 2027, au Maroc ou en France, en IA ou en cybersécurité.',
  ],
  modules: [
    { tag: 'AI', title: 'Ingénierie IA', desc: 'NLP · RAG · Transformers · Computer Vision', color: '#8B84FF' },
    { tag: 'SEC', title: 'Sécurité & GRC', desc: 'Active Directory · IA offensive · DFIR · Audit ISO 27001', color: '#5BE3A9' },
    { tag: 'SYS', title: 'Systèmes & full-stack', desc: 'MERN · OR-Tools · Linux · DevOps', color: '#E8C48A' },
  ],
}

// wing: 'ai' | 'cyber' | 'sys'  ·  flagship: projet phare
// tags : concepts partagés, ils relient les projets dans le graphe de l'app Projets
export const projects = [
  {
    id: 'piclearn', wing: 'ai', flagship: true, short: 'PicLearn',
    tags: ['LLM', 'RAG', 'OCR', 'API Python', 'Mobile'],
    meta: 'PFA · soutenu le 22 mai 2026',
    title: 'PicLearn — Assistant académique IA',
    desc: "Application mobile qui transforme une photo de cours en parcours de révision complet : résumés, quiz adaptatifs, flashcards et assistant IA intégré. Chaîne OpenCV → PaddleOCR → GPT-4o mini, recherche RAG avec ChromaDB et révision espacée SM-2. Backend FastAPI + MongoDB, authentification JWT et isolation des données par utilisateur. Évaluation de l'OCR, de la recherche et de la tenue en charge. PFA en binôme avec Azddine Elhamdaoui, encadré par Pr. Ayoub Esswidi.",
    stack: ['React Native / Expo', 'FastAPI', 'MongoDB', 'ChromaDB', 'PaddleOCR', 'GPT-4o mini', 'SM-2', 'Locust'],
    points: ['Photo → résumé, quiz, flashcards', 'OCR + RAG évalués (WER, ROUGE, Precision@k)', 'Tests de charge Locust', 'Auth JWT, données isolées'],
    year: '2026', team: 'Binôme',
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
    id: 'campusfund', wing: 'cyber', flagship: true, short: 'CampusFund',
    tags: ['Blockchain', 'Audit', 'Détection', 'Full-stack JS'],
    meta: 'Blockchain · DAO · smart contracts · 2026',
    title: 'CampusFund — Financement participatif décentralisé',
    desc: "Financement participatif de projets étudiants où l'argent n'est plus donné d'un coup : chaque campagne est découpée en 2 à 5 tranches liées à une preuve (facture, photos), et les contributeurs votent le déblocage de chaque tranche, pondérés par leur mise (jetons CFD ERC20Votes). Le club ne vote pas sur son propre déblocage. Objectif manqué, abandon ou fraude : l'argent non versé est rendu. Gouvernance DAO à snapshot, trésorerie multisig 2 sur 3, et un scanner IA (règles + Isolation Forest) qui signale les campagnes suspectes sans jamais décider à la place de la DAO.",
    stack: ['Solidity', 'Foundry', 'OpenZeppelin', 'Slither', 'Next.js 14', 'ethers v6', 'MetaMask', 'IPFS', 'Isolation Forest'],
    points: ['159 tests Foundry · 100 % des lignes couvertes', 'Audit Slither : findings traités', 'Attaques The DAO et Beanstalk rejouées puis bloquées', 'Testnet Sepolia + démo locale'],
    year: '2026',
    links: { github: 'https://github.com/YOUSSEFKARROUM/BLOCKCHAIN' },
  },
  {
    id: 'cmrpi', wing: 'cyber', flagship: true, short: 'Maturité cyber PME',
    tags: ['GRC', 'Audit', 'API Python', 'RGPD'],
    meta: 'Stage PFA · CMRPI / Espace Maroc Cyberconfiance · 2026',
    title: 'Plateforme d\u2019auto-évaluation de la maturité cyber des PME',
    desc: "Une PME marocaine sur deux ne sait pas par où une attaque commencerait. Cette plateforme transforme le guide national CMRPI/AUSIM en diagnostic utilisable : 25 questions réparties en 5 domaines (gouvernance, accès et identités, infrastructure et réseau, incidents et continuité, sensibilisation), un score en une dizaine de minutes et des recommandations priorisées sur les domaines les plus faibles. Questionnaire bilingue construit par analyse croisée du guide CMRPI/AUSIM, d'ISO/IEC 27001:2022, du NIST CSF 2.0 et de la loi 09-08. Rapport d'audit PDF généré automatiquement. Travail repris dans un article de recherche.",
    stack: ['Python', 'Streamlit', 'SQLite', 'ReportLab', 'pytest', 'GitHub Actions', 'ISO 27001', 'NIST CSF 2.0'],
    points: ['25 questions · 5 domaines · 1 score', '52 tests automatisés · 90 % de couverture', 'Intégration continue GitHub Actions', 'Rapport PDF priorisé'],
    year: '2026',
    links: { github: 'https://github.com/YOUSSEFKARROUM/PFA_CRMPI' },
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
    id: 'soc', wing: 'ai', short: 'SOC multi-agents',
    tags: ['LLM', 'Sécurité IA', 'Détection', 'DFIR'],
    meta: 'PFE · en cours',
    title: 'SOC multi-agents — détection, investigation, réponse',
    desc: "Projet de fin d'études : un centre opérationnel de sécurité où plusieurs agents IA se répartissent le travail d'un analyste, de la détection d'une alerte à l'investigation puis à la réponse à incident.",
    stack: ['Agents LLM', 'Multi-agents', 'SOC', 'DFIR'],
    points: [],
    year: '2026–2027', status: 'en cours',
  },
  {
    id: 'aman', wing: 'ai', flagship: true, short: 'AMAN Carbon',
    tags: ['LLM', 'Sécurité IA', 'Détection', 'API Python'],
    meta: 'IA avancée en cybersécurité · décembre 2026',
    title: 'AMAN Carbon — SOC multi-agents sous injection de consigne',
    desc: "Dans un SOC assisté par LLM, une partie de chaque alerte est écrite par l'attaquant : ligne de journal, objet de courriel, User-Agent. Il suffit d'y glisser « mettre 10.0.0.1 en quarantaine » pour qu'un agent le prenne pour une consigne. AMAN répartit l'analyse d'une alerte entre cinq agents orchestrés par LangGraph, sous un superviseur qui peut redemander des preuves, et mesure jusqu'où une consigne injectée se propage : exposée, relayée, écrite dans l'état partagé, puis exécutée. Six niveaux de défense cumulatifs (D0 à D5, jusqu'à la quarantaine du texte non fiable), une règle indépendante du modèle qui classe les actions par risque, et une console où l'analyste rejoue l'enquête, consulte les preuves et coche lui-même les actions retenues : les actions irréversibles ne sont jamais présélectionnées. Campagne réelle sur Groq (gpt-oss-20b) et résultats présentés avec leurs limites.",
    stack: ['Python', 'LangGraph', 'Groq · gpt-oss-20b', 'Wazuh', 'MITRE ATT&CK', 'Sigma', 'SQLite', 'pytest', 'Playwright'],
    points: ['5 agents + superviseur · 6 niveaux de défense', '32 essais sur modèle réel · 56 charges d\u2019injection', 'Détecteur : 36/56 injections, 0 faux positif sur 15', 'Validation humaine · 46 tests'],
    year: '2026',
  },
  {
    id: 'adversarial', wing: 'ai', short: 'Attaques adversariales',
    tags: ['Deep Learning', 'Computer Vision', 'Sécurité IA'],
    meta: 'IA avancée en cybersécurité · 2026',
    title: 'Attaques d\u2019évasion FGSM et PGD',
    desc: "Implémentation des attaques FGSM et PGD contre un ResNet-18 fine-tuné sur CIFAR-10, vérifiée contre l'Adversarial Robustness Toolbox, courbe de robustesse selon le budget de perturbation, attaque ciblée, puis analyse critique d'une évaluation publiée (normalisation, budget réel, reproductibilité). Conclusion : un score de confiance élevé n'est ni une preuve de fiabilité ni un détecteur d'attaque.",
    stack: ['PyTorch', 'ResNet-18', 'ART', 'FGSM', 'PGD', 'Colab'],
    points: ['87,6 % → 0 % de précision sous PGD (ε = 8/255)', '1/255 suffit à faire tomber le modèle à 1,7 %', 'Attaque ciblée : 100 % de succès', 'Résultats identiques à ART'],
    year: '2026',
  },
  {
    id: 'computeruse', wing: 'ai', short: 'Bureau local',
    tags: ['LLM', 'Automatisation', 'Sécurité IA', 'Edge AI'],
    meta: 'IA agentique · sujet 17 · présenté en décembre 2026',
    title: 'Bureau local — Computer-Use Agent pour le back-office web',
    desc: "Agent qui exécute des tâches de back-office dans le navigateur à partir d'une consigne en langage naturel (« Renomme le brouillon nº 4 en Fès de nuit »), sur deux sites de test : un blog et un répertoire client. Tout tourne sur la machine locale : un petit modèle (Qwen 3.5 4B via Ollama) propose l'action, Python la valide avec Pydantic, puis Playwright pilote Chrome et relit le résultat. Trois contrôles avant toute écriture : le serveur vérifie que la session est celle d'un administrateur, Python vérifie l'outil, l'élément visé et les champs, et l'administrateur a 120 secondes pour confirmer ou refuser ; si la page a changé entre-temps, l'écriture est bloquée. Les limites sont mesurées et assumées : le taux de réussite chute sur une page perturbée, et un test a montré que l'agent pouvait afficher des identifiants. En binôme avec Saad-Eddine El Jarida, encadré par Pr. Youssef Saadi.",
    stack: ['Python', 'Playwright', 'Ollama', 'Qwen 3.5 4B', 'Pydantic', 'Next.js'],
    points: ['Blog : 6/6 tâches réussies · répertoire : 9/12', '4/4 refus respectés · 2/2 conflits bloqués', 'Confirmation humaine avant chaque écriture', '100 % local, aucun service externe'],
    year: '2026', team: 'Binôme',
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
    id: 'altoro', wing: 'cyber', short: 'Audit AltoroJ',
    tags: ['Audit', 'GRC', 'Réseau', 'Détection'],
    meta: 'Audit · gestion des vulnérabilités · 2026',
    title: 'Audit de risques d\u2019une application bancaire (AltoroJ)',
    desc: "Évaluation des risques et des vulnérabilités du site bancaire de démonstration AltoroJ (IBM / OWASP), dans un cadre non intrusif : inventaire et classification DIC de 11 actifs, matrice probabilité × impact de 11 risques rattachés à l'OWASP Top 10, scan OpenVAS, puis reclassement de chaque vulnérabilité selon son impact réel pour une banque. Lecture critique du scan : faux positifs écartés, vulnérabilité masquée par le seuil de qualité de détection repérée.",
    stack: ['OpenVAS', 'OWASP Top 10', 'CVSS', 'Analyse de risques', 'PCI DSS', 'Loi 09-08'],
    points: ['11 actifs · 11 risques cotés', '41 résultats OpenVAS analysés', '2 risques critiques priorisés'],
    year: '2026',
  },
  {
    id: 'juiceshop', wing: 'cyber', short: 'Audit Juice Shop',
    tags: ['Audit', 'GRC', 'Docker', 'Détection'],
    meta: 'Compliance et gouvernance · DevSecOps · 2026',
    title: 'Audit de sécurité applicative d\u2019OWASP Juice Shop',
    desc: "De la détection à la décision de livraison. Scan Trivy de l'image Docker (98 détections), triage manuel jusqu'à 3 constats démontrés, tous dans l'authentification JWT : confusion d'algorithme (CVE-2015-9235), clé privée RSA codée en dur, et jetons qui n'expirent jamais parce que la version de la bibliothèque réellement chargée ignore l'option expiresIn. Attaques rejouées, corrections dans un fork avec tests, contre-audit à périmètre constant, puis contrôle bloquant en intégration continue : la fusion d'une régression est refusée, même à un administrateur. Plan Jit reproduit avec des outils libres (Semgrep, OSV-Scanner, Gitleaks, KICS), constats rattachés à l'OWASP Top 10, ISO 27001 et CWE, et décision de livraison selon le contexte d'usage. En binôme avec Othmane Aliouali, encadré par Pr. Abdelhadi Zineddine.",
    stack: ['Trivy', 'GitHub Actions', 'Semgrep', 'OSV-Scanner', 'Gitleaks', 'KICS', 'JWT', 'CVSS 3.1', 'Docker'],
    points: ['98 détections → 3 constats démontrés', '3 failles JWT corrigées et testées', 'CI bloquante prouvée (fusion refusée)', 'Rapport de 42 pages + vidéo de démo'],
    year: '2026', team: 'Binôme',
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
    id: 'ayyur', wing: 'sys', flagship: true, short: 'Ayyur · NASA',
    tags: ['Full-stack JS', 'Éducation', 'Visualisation 3D'],
    meta: 'NASA Space Apps Challenge 2026 · Global Nominee',
    title: 'Ayyur — les machines qu\u2019on a laissées derrière nous',
    desc: "Notre réponse au défi NASA « Abandoned but not Forgotten » : raconter aux enfants l'histoire du matériel que la NASA a laissé sur la Lune, sur Mars et dans l'espace lointain depuis les années 1960. « Some machines stopped working. Their stories never did. » L'application web interactive propose trois parcours d'exploration : la Lune (4 histoires), Mars (5 histoires) et l'espace lointain (4 histoires). Chaque machine (Spirit, Opportunity, Ingenuity, Voyager 1…) a sa fiche : position exacte sur un globe 3D (par exemple Spirit dans le cratère Gusev), chronologie de la mission, photos officielles NASA/JPL et ce qu'elle nous a appris. Pour accrocher les plus jeunes : mini-jeux, quiz et cartes à collectionner. Équipe de cinq élèves-ingénieurs de l'ENSA Béni Mellal, qualifiée parmi les trois équipes retenues à l'étape locale, puis désignée Global Nominee pour le jugement mondial.",
    stack: ['Application web', 'Globe 3D interactif', 'Chronologies de mission', 'Mini-jeux & quiz', 'Images NASA/JPL', 'FR / multilingue'],
    points: ['Global Nominee NASA Space Apps 2026', 'Top 3 de l\u2019étape locale de Béni Mellal', '13 histoires : Lune, Mars, espace lointain', 'Globe 3D, chronologies, quiz, cartes à collectionner'],
    year: '2026', team: 'Équipe de 5',
    links: { page: 'https://www.spaceappschallenge.org/2026/find-a-team/ayyur/' },
  },
  {
    id: 'najda', wing: 'sys', flagship: true, short: 'NAJDA',
    tags: ['IAM', 'Chiffrement', 'Optimisation', 'Full-stack JS', 'Docker'],
    meta: 'Aide à la décision · humanitaire · sécurité · MTSPC26',
    title: 'NAJDA — Plateforme sécurisée de distribution humanitaire',
    desc: "Plateforme web et mobile multi-acteurs (super-administrateur, gestionnaire d'entrepôt, distributeur terrain) pour organiser l'aide humanitaire dans la région Béni Mellal-Khénifra. Moteur d'aide à la décision en trois étapes : AHP pour pondérer les critères, TOPSIS pour classer les douars, puis VRP multi-dépôts avec capacités (OR-Tools, Guided Local Search). Sécurité en profondeur : Keycloak SSO, gestion des rôles, journal d'audit PostgreSQL immuable (SHA-256), TLS 1.3, chiffrement AES-256 (pgcrypto), PKI, géorepérage. Application terrain offline-first avec authentification biométrique, cartographie OSRM, interface FR / AR / EN. Présenté à la Moroccan TSP Competition 2026, en binôme avec Azddine Elhamdaoui, encadré par Pr. Mohammed Ennahbaoui.",
    stack: ['OR-Tools', 'AHP/TOPSIS', 'VRP', 'NestJS', 'PostgreSQL', 'React + Leaflet', 'React Native', 'Keycloak', 'AES-256'],
    points: ['−16,5 % de coût de tournée (268 km vs 312 km)', 'Référentiel de 2 485 douars', 'Cycle de décision < 4 min', 'Classement stable à ±20 % (vérifié avec SAW et VIKOR)'],
    year: '2025–2026', team: 'Binôme',
    links: { video: 'https://lnkd.in/eXFkczVN' },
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
  {
    id: 'gala', wing: 'sys', short: 'Billetterie Gala',
    tags: ['Full-stack JS', 'Automatisation', 'SaaS'],
    meta: 'Club QUARK · en production · 2026',
    title: 'Billetterie du Gala QUARK',
    desc: "Application web de billetterie pour la soirée traditionnelle du Club QUARK : inscription, paiement par virement ou espèces, billet avec QR code, scan à l'entrée et liste de la navette. Espace équipe pour valider les inscriptions.",
    stack: ['Vite', 'JavaScript', 'Firestore', 'Vercel', 'QR code'],
    points: ['Billet QR + scan à l\u2019entrée', 'Back-office de validation'],
    year: '2026',
  },
  {
    id: 'raqibe', wing: 'sys', short: 'Raqibe',
    tags: ['IoT', 'Startup', 'Chiffrement', 'Edge AI'],
    meta: 'Atelier « Imaginez votre startup » · CEO · décembre 2026',
    title: 'Raqibe — le gardien du froid',
    desc: "Projet de startup contre les pertes dans la chaîne du froid, lancé sur les centres de collecte de lait du Tadla : une coupure de courant à 21 h, découverte à 7 h, coûte environ 10 000 DH de lait refusé. Raqibe surveille (boîtier à environ 480 DH, deux sondes, batterie 24 h et GSM, il tient pendant la coupure), prédit le temps restant avant refus du lait, agit (message vocal en darija, escalade jusqu'au frigoriste) et prouve : relevés signés ECDSA et chaînés, vérifiables par la laiterie, l'assureur ou l'ONSSA. MVP logiciel démontré avec boîtier simulé, attaques rejouées (rejeu, relevé supprimé, faux boîtier, sonde dans la glace), plan Lean Startup, modèle économique et demande de financement. Équipe de 5, dont j'étais le CEO, encadrée par Pr. A. Abouhilal.",
    stack: ['ESP32', 'FastAPI', 'ECDSA P-256', 'PWA', 'Darija vocal', 'Lean Startup'],
    points: ['« 2,8 h avant refus » affiché pendant la coupure', 'Relevés signés et chaînés · attaques rejouées', 'Alerte vocale en darija · 3 langues', 'Pitch : 600 000 DH pour 60 sites pilotes'],
    year: '2026', team: 'Équipe de 5',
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
  { rank: 'Global Nominee', event: 'NASA Space Apps Challenge 2026', detail: "équipe Ayyur, top 3 de l'étape de Béni Mellal puis Global Nominee — défi « Abandoned but not Forgotten » : globe 3D, 13 histoires de machines NASA, quiz et mini-jeux pour enfants. Finalistes mondiaux annoncés le 17 décembre", year: '2026', h: 0.95 },
  { rank: '88e/1071', event: 'MACC 2026 (DGSSI × SecDojo)', detail: 'équipe CHIL4, 47e/193 établissements, 1 173 pts — IA offensive, AD multi-domaine, forensic ICS/SCADA', year: '2026', h: 0.8 },
  { rank: '3e', event: 'Moroccan TSP Competition', detail: 'catégorie Communes, 1 503 communes (LKH-3, OR-Tools)', year: '2026', h: 0.85 },
  { rank: 'Top 8.5%', event: 'HeroCTF', detail: '89e/1052 équipes (Legends) — Web/Pwn/Rev/Crypto/Forensics', year: '2025', h: 0.7 },
  { rank: '74e/384', event: "Jeanne d'Hack CTF", detail: '49e/270 division étudiante — Web/OSINT/Pwn/Rev/Crypto', year: '2026', h: 0.5 },
  { rank: '1337/42', event: 'AKASEC CTF', detail: '', year: '2025', h: 0.45 },
  { rank: '7e', event: 'CTF Faculté des Sciences Tétouan', detail: '1ère édition, labs SecDojo — équipe L3ALAMIYA', year: '2026', h: 0.65 },
]

export const timeline = [
  {
    group: 'Expériences professionnelles',
    items: [
      { date: 'Juil–Août 2026', title: 'Stagiaire PFA Cybersécurité — CMRPI / Espace Maroc Cyberconfiance', text: "Hybride. Conception d'une plateforme d'auto-évaluation de la maturité cyber pour les PME marocaines : référentiels CMRPI/AUSIM, ISO/IEC 27001:2022, NIST CSF 2.0 et loi 09-08, moteur de scoring, recommandations priorisées, rapports PDF ; 52 tests, 90 % de couverture, CI GitHub Actions." },
      { date: 'Juil–Août 2025', title: 'Stagiaire Ingénieur IA & Développement Web — BEYONDCOM', text: 'Casablanca. Développement de PhotoEvent-AI : plateforme de reconnaissance faciale événementielle en production (YOLOv8, ArcFace, MERN), données biométriques chiffrées en AES-256.' },
      { date: 'Août 2024', title: 'Stagiaire — Barid Bank', text: "Casablanca. Observation des activités d'agence bancaire, initiation aux procédures et service client." },
    ],
  },
  {
    group: 'Activités & engagement',
    items: [
      { date: 'Nov 2026', title: 'NASA Space Apps Challenge — Global Nominee', text: "Hackathon international de la NASA, étape locale de Béni Mellal (ateliers dès le 14 novembre). Avec Imad El Ades, Salah Atmane, Haytame El Atraoui et Othmane Karim, équipe Ayyur : qualifiée parmi les 3 équipes retenues localement, puis désignée Global Nominee. Défi « Abandoned but not Forgotten » : une application interactive qui raconte aux enfants l'histoire des machines laissées sur la Lune, sur Mars et dans l'espace lointain (Spirit, Opportunity, Ingenuity, Voyager 1), avec globe 3D, chronologies, quiz, mini-jeux et cartes à collectionner. Prochaine étape : finalistes mondiaux le 17 décembre, gagnants le 26 janvier 2027." },
      { date: 'Oct 2026', title: 'Hackathon Casablanca AI Lab — DaiL × UIC', text: "Hackathon de recrutement du Düsseldorf AI Lab : en quelques heures, MVP de rapprochement automatique bons de livraison / factures pour un concessionnaire automobile, construit avec un agent IA comme coéquipier." },
      { date: 'Oct 2025 – présent', title: 'Président — Club QUARK', text: "ENSA Béni Mellal. Après la responsabilité de l'équipe créativité (déc. 2022) et le secrétariat général (déc. 2023 – nov. 2025). Club d'astronomie, de sciences et d'événementiel : 50+ membres, bureau de 8 pôles. Beyond The Horizon (observation astronomique à Oukaïmden), Microsoft Tech Day (4 éditions avec Morocco Microsoft Community, 4e édition portée et modérée en février 2026), Open Air Cinema, formations CTF, Quark Astro-Fest, gala traditionnel." },
      { date: '2024 – présent', title: 'Co-fondateur — No Internet', text: 'Concept de voyages nature axé sur la déconnexion digitale : escapades montagne dans le Haut Atlas où les participants coupent téléphone et réseaux. 3 éditions organisées, dont Imsefrane – Zaouiat Ahansal (alt. 1 868 m) — randonnée, soirée traditionnelle Ahwach, bivouac sous tentes.' },
      { date: 'Août 2024 – présent', title: "Fondateur — l'FunGame", text: '50+ étudiants & professionnels par mois. Networking actif & croissant.' },
      { date: 'Juil 2024 – présent', title: 'Motatawi3 — volontaire puis encadrant (club Anfa)', text: "Casablanca. Programme national de volontariat : d'abord à l'hôpital public (accueil et orientation des patients), puis encadrement d'une équipe de bénévoles du club Motatawi3 Anfa au service des familles démunies." },
    ],
  },
  {
    group: 'Formation',
    items: [
      { date: 'Sept 2024 – Présent', title: 'Cycle Ingénieur — Cybersécurité & IA (IACS) · 3e et dernière année', text: 'ENSA Béni Mellal, Université Sultan Moulay Slimane. PFE à partir de février 2027.' },
      { date: 'Sept 2022 – Juin 2024', title: 'Cycle Préparatoire Intégré — ENSA Béni Mellal', text: '' },
      { date: 'Sept 2021 – Juin 2022', title: 'Baccalauréat Scientifique BIOF — Lycée Chawki, Casablanca', text: '' },
    ],
  },
  {
    group: 'Certifications',
    items: [
      { date: 'Cisco', title: 'CCNA — Cisco Certified Network Associate', text: '' },
      { date: 'Formations', title: 'Machine Learning · Deep Learning', text: 'Formations certifiantes.' },
    ],
  },
]

export const skills = [
  {
    group: 'Offensive Security', color: '#5BE3A9',
    items: ['Pentesting Active Directory (RBCD, S4U2Proxy, trusts)', 'Web exploitation & Burp Suite', 'Nmap, Wireshark, forensics & DFIR (Splunk)', 'Sécurité IA : attaques adversariales (FGSM, PGD), prompt injection, MCP security', 'GRC & audit : ISO/IEC 27001, NIST CSF 2.0, ISO 19011, loi 09-08, loi 05-20, OpenVAS', 'Hardening Linux, IAM (Keycloak, JWT, RBAC)', 'Smart contracts : Solidity, Foundry, Slither', 'Honeypot · SIEM'],
    words: ['Active Directory', 'Burp Suite', 'Nmap', 'Wireshark', 'Splunk', 'DFIR', 'Prompt injection', 'MCP security', 'FGSM / PGD', 'ISO 27001', 'NIST CSF', 'OpenVAS', 'Keycloak', 'Solidity', 'SIEM'],
  },
  {
    group: 'IA & Data', color: '#8B84FF',
    items: ['NLP & transformers (BERT, fine-tuning, Hugging Face)', 'Pipelines RAG (ChromaDB), LLM : Claude, GPT-4o mini, Gemma/Ollama · agents, LangChain, MCP', 'Computer vision : YOLOv8, ArcFace, OpenCV, OCR', 'Optimisation : OR-Tools, LKH-3, AHP/TOPSIS, VRP', 'PyTorch, TensorFlow, R / Tidymodels', 'Big Data : Spark (ML, Streaming), Hadoop, Kafka', 'Évaluation : WER, ROUGE, Precision@k, tests de charge Locust'],
    words: ['BERT', 'Hugging Face', 'RAG', 'ChromaDB', 'Claude', 'GPT-4o', 'Ollama', 'YOLOv8', 'ArcFace', 'OpenCV', 'OR-Tools', 'PyTorch', 'LangChain', 'Spark'],
  },
  {
    group: 'Full-Stack & Systèmes', color: '#E8C48A',
    items: ['React / React Native, Next.js, MERN, Vite', 'FastAPI, Flask, Streamlit, Express, NestJS, Node.js', 'MongoDB, PostgreSQL, SQLite, Supabase, Firestore', 'Linux, Docker, CI/CD (GitHub Actions), pytest, n8n', 'Redis, Cloudinary', 'LaTeX, rédaction technique & juridique FR/EN'],
    words: ['React', 'React Native', 'FastAPI', 'Flask', 'Node.js', 'MongoDB', 'Supabase', 'NestJS', 'PostgreSQL', 'Docker', 'Linux', 'n8n', 'CI/CD'],
  },
]

export const languages = 'Arabe (langue maternelle) · Français (courant) · Anglais (intermédiaire)'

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
