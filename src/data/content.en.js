// English version of the portfolio content.
// Only the text is translated here: any field missing in this file falls back
// to the French text from content.js (projects are matched by id, other lists by position).

export const TAGS = {
  'Biométrie': 'Biometrics', 'Chiffrement': 'Encryption', 'RGPD': 'GDPR', 'Détection': 'Detection', 'Sécurité IA': 'AI security',
  'Automatisation': 'Automation', 'Réseau': 'Networking', 'IA responsable': 'Responsible AI', 'Éducation': 'Education',
  'Visualisation 3D': '3D visualisation', 'Optimisation': 'Optimisation', 'API Python': 'Python API',
}

export const profile = {
  signature: 'I build AI systems end to end, then I attack them to make them stronger.',
  school: 'ENSA Béni Mellal · AI & Cybersecurity · final year',
  availability: '5 to 6 month final-year internship from February 2027 · Morocco or France',
}

export const recon = [
  {},
  {},
  { t: '[+] School .... ENSA Béni Mellal · AI & Cybersecurity · final year' },
  { t: '[+] Base of operations .... Casablanca, MA (remote)' },
  { t: '[+] Open ports:' },
  {},
  {},
  {},
  { t: '[+] Status .... looking for a final-year internship · February 2027' },
  { t: '[+] Vulnerabilities .... 0 critical (hardened systems)' },
  {},
]

export const about = {
  text: [
    'Final-year engineering student in AI & Cybersecurity at ENSA Béni Mellal. A hybrid profile between security (Active Directory pentesting, CTFs, audit and GRC) and AI engineering (vision, NLP, RAG, agents), tied together by full-stack development shipped to production.',
    'This double skill set is a choice: the most interesting AI systems to build are also the most interesting to attack. Prompt injection, MCP security, offensive AI.',
    'I am looking for a 5 to 6 month final-year internship (PFE) from February 2027, in Morocco or France, in AI or cybersecurity.',
  ],
  modules: [
    { title: 'AI engineering' },
    { title: 'Security & GRC', desc: 'Active Directory · Offensive AI · DFIR · ISO 27001 audit' },
    { title: 'Systems & full-stack' },
  ],
}

export const projects = [
  {
    id: 'piclearn',
    meta: 'Final-year project (PFA) · defended on 22 May 2026',
    title: 'PicLearn — AI study assistant',
    desc: 'Mobile app that turns a photo of course notes into a full revision path: summaries, adaptive quizzes, flashcards and a built-in AI assistant. OpenCV → PaddleOCR → GPT-4o mini pipeline, RAG search with ChromaDB and SM-2 spaced repetition. FastAPI + MongoDB backend, JWT authentication and per-user data isolation. OCR, retrieval and load were all evaluated. Built in a pair with Azddine Elhamdaoui, supervised by Pr. Ayoub Esswidi.',
    points: ['Photo → summary, quiz, flashcards', 'OCR + RAG evaluated (WER, ROUGE, Precision@k)', 'Locust load tests', 'JWT auth, isolated data'],
    team: 'Pair',
  },
  {
    id: 'photoevent',
    meta: 'Computer Vision · in production · BEYONDCOM internship (Jul–Aug 2025)',
    title: 'PhotoEvent-AI — Smart event photo management',
    desc: 'Face recognition platform for event photo management, built for BEYONDCOM (MICE events). Full-stack MERN architecture plus a Python microservice. Two AI stacks: Node.js (face-api.js, SSD MobileNet v1, 128D embeddings) for speed, Python (YOLOv8, ArcFace R100, 512D embeddings) for maximum accuracy. Organiser, participant and admin interfaces. Security: AES-256 encryption of biometric data, GDPR consent with the right to be forgotten, Cloudinary storage.',
    points: ['93.2% average accuracy (97.5% best case)', '< 3s per processed photo', 'SUS 84/100', 'Two stacks: speed + accuracy'],
  },
  {
    id: 'campusfund',
    title: 'CampusFund — Decentralised crowdfunding',
    desc: 'Crowdfunding for student projects where money is no longer handed over in one go: each campaign is split into 2 to 5 tranches tied to a proof (invoice, photos), and backers vote to release each tranche, weighted by their stake (CFD ERC20Votes tokens). The club cannot vote on its own release. Missed goal, abandonment or fraud: unreleased money is refunded. Snapshot-based DAO governance, 2-of-3 multisig treasury, and an AI scanner (rules + Isolation Forest) that flags suspicious campaigns without ever deciding for the DAO.',
    points: ['159 Foundry tests · 100% line coverage', 'Slither audit: findings fixed', 'The DAO and Beanstalk attacks replayed then blocked', 'Sepolia testnet + local demo'],
  },
  {
    id: 'cmrpi',
    short: 'SME cyber maturity',
    meta: 'Internship · CMRPI / Espace Maroc Cyberconfiance · 2026',
    title: 'Cyber maturity self-assessment platform for SMEs',
    desc: 'One Moroccan SME in two has no idea where an attack would start. This platform turns the national CMRPI/AUSIM guide into a usable diagnosis: 25 questions across 5 domains (governance, access and identity, infrastructure and network, incidents and continuity, awareness), a score in about ten minutes and prioritised recommendations on the weakest domains. Bilingual questionnaire built by cross-analysing the CMRPI/AUSIM guide, ISO/IEC 27001:2022, NIST CSF 2.0 and Moroccan law 09-08. Automatically generated PDF audit report. The work was reused in a research paper.',
    points: ['25 questions · 5 domains · 1 score', '52 automated tests · 90% coverage', 'Continuous integration with GitHub Actions', 'Prioritised PDF report'],
  },
  {
    id: 'bert',
    title: 'BERT classification — RACE',
    desc: 'Fine-tuning BERT for multiple-choice reading comprehension on the RACE corpus (27k passages, 100k questions). PyTorch + Hugging Face pipeline from tokenisation to error analysis.',
    points: ['71.2% accuracy · chance is 25%'],
  },
  {
    id: 'elma',
    meta: 'Campus assistant · Edge AI',
    title: 'ELMA — Campus AI assistant',
    desc: 'Generative AI assistant running locally (edge-first) for a smart campus: course summaries, answers to students, degraded offline mode. Edge/Fog/Cloud architecture.',
    points: ['latency < 200 ms'],
  },
  {
    id: 'signes',
    short: 'Sign → Speech',
    meta: 'Deep Learning · social impact',
    title: 'Sign language → Speech',
    desc: 'Real-time translation of sign language into speech: MediaPipe landmarks, CNN / CNN-LSTM / Transformer architectures, gTTS speech synthesis, Streamlit + TensorFlow Lite deployment.',
  },
  {
    id: 'soc',
    short: 'Multi-agent SOC',
    meta: 'Final-year project · in progress',
    title: 'Multi-agent SOC — detection, investigation, response',
    desc: 'Final-year project: a security operations centre where several AI agents share an analyst’s work, from detecting an alert to investigating it and responding to the incident.',
    stack: ['LLM agents', 'Multi-agent', 'SOC', 'DFIR'],
  },
  {
    id: 'aman',
    meta: 'Advanced AI for cybersecurity · December 2026',
    title: 'AMAN Carbon — Multi-agent SOC under prompt injection',
    desc: 'In an LLM-assisted SOC, part of every alert is written by the attacker: a log line, an email subject, a User-Agent. Slipping “quarantine 10.0.0.1” into it is enough for an agent to take it as an instruction. AMAN splits the analysis of an alert across five agents orchestrated by LangGraph, under a supervisor that can ask for more evidence, and measures how far an injected instruction spreads: exposed, relayed, written to shared state, then executed. Six cumulative defence levels (D0 to D5, up to quarantining untrusted text), a model-independent rule that ranks actions by risk, and a console where the analyst replays the investigation, checks the evidence and ticks the actions to keep: irreversible actions are never preselected. Real campaign on Groq (gpt-oss-20b), with results reported alongside their limits.',
    points: ['5 agents + supervisor · 6 defence levels', '32 runs on a real model · 56 injection payloads', 'Detector: 36/56 injections, 0 false positives on 15', 'Human approval · 46 tests'],
  },
  {
    id: 'adversarial',
    short: 'Adversarial attacks',
    meta: 'Advanced AI for cybersecurity · 2026',
    title: 'FGSM and PGD evasion attacks',
    desc: 'FGSM and PGD attacks implemented against a ResNet-18 fine-tuned on CIFAR-10, checked against the Adversarial Robustness Toolbox, robustness curve across perturbation budgets, targeted attack, then a critical review of a published evaluation (normalisation, real budget, reproducibility). Conclusion: a high confidence score is neither proof of reliability nor an attack detector.',
    points: ['87.6% → 0% accuracy under PGD (ε = 8/255)', '1/255 is enough to drop the model to 1.7%', 'Targeted attack: 100% success', 'Results match ART'],
  },
  {
    id: 'computeruse',
    short: 'Bureau local',
    meta: 'Agentic AI · topic 17 · presented December 2026',
    title: 'Bureau local — Computer-Use Agent for web back-office work',
    desc: 'Agent that carries out back-office tasks in the browser from a plain-language instruction (“Rename draft no. 4 to Fès by night”), on two test sites: a blog and a customer directory. Everything runs on the local machine: a small model (Qwen 3.5 4B via Ollama) proposes the action, Python validates it with Pydantic, then Playwright drives Chrome and reads back the result. Three checks before any write: the server checks the session belongs to an administrator, Python checks the tool, the target item and the fields, and the administrator has 120 seconds to confirm or refuse; if the page changed in the meantime, the write is blocked. Limits are measured and stated: success drops on a perturbed page, and one test showed the agent could display credentials. In a pair with Saad-Eddine El Jarida, supervised by Prof. Youssef Saadi.',
    stack: ['Python', 'Playwright', 'Ollama', 'Qwen 3.5 4B', 'Pydantic', 'Next.js'],
    points: ['Blog: 6/6 tasks succeeded · directory: 9/12', '4/4 refusals respected · 2/2 conflicts blocked', 'Human confirmation before every write', '100% local, no external service'],
    team: 'Pair',
  },
  {
    id: 'honeypot',
    meta: 'Defensive security · network',
    title: 'Intrusion detection honeypot',
    desc: 'Honeypot simulating vulnerable dockerised services (Telnet, FTP, HTTP) to attract, detect and analyse automated attacks on a network. Captures real attacks in real time with full logging and SIEM-ready exports.',
    points: ['< 200ms capture · 100% of sessions logged'],
  },
  {
    id: 'factures',
    short: 'Invoice extractor',
    meta: 'Automation · LLM · OCR',
    title: 'Smart invoice extractor',
    desc: 'No-code pipeline that automatically extracts data from invoices (PDF, images). n8n orchestration with GPT-4o for analysis, OCR for reading, structured output in Google Sheets and real-time Telegram notifications.',
    points: ['zero manual entry · structured in < 30s'],
  },
  {
    id: 'dfir',
    title: 'Linux compromise detection',
    desc: 'Full attack → incident response simulation on a Linux server: hardening, auditd logging, SSH brute force (Hydra), IOC analysis, timeline reconstruction and removal of persistence.',
  },
  {
    id: 'altoro',
    short: 'AltoroJ audit',
    meta: 'Audit · vulnerability management · 2026',
    title: 'Risk audit of a banking application (AltoroJ)',
    desc: 'Risk and vulnerability assessment of the AltoroJ demo banking site (IBM / OWASP), in a non-intrusive setting: inventory and CIA classification of 11 assets, likelihood × impact matrix of 11 risks mapped to the OWASP Top 10, OpenVAS scan, then each vulnerability re-ranked by its real impact for a bank. Critical reading of the scan: false positives discarded, and a vulnerability hidden by the quality-of-detection threshold spotted.',
    stack: ['OpenVAS', 'OWASP Top 10', 'CVSS', 'Risk analysis', 'PCI DSS', 'Law 09-08'],
    points: ['11 assets · 11 rated risks', '41 OpenVAS results analysed', '2 critical risks prioritised'],
  },
  {
    id: 'juiceshop',
    short: 'Juice Shop audit',
    meta: 'Compliance and governance · DevSecOps · 2026',
    title: 'Application security audit of OWASP Juice Shop',
    desc: 'From detection to the release decision. Trivy scan of the Docker image (98 findings), manual triage down to 3 proven issues, all in JWT authentication: algorithm confusion (CVE-2015-9235), a hard-coded RSA private key, and tokens that never expire because the library version actually loaded ignores the expiresIn option. Attacks replayed, fixes in a fork with tests, a same-scope re-audit, then a blocking check in continuous integration: merging a regression is refused, even to an administrator. Jit plan reproduced with open-source tools (Semgrep, OSV-Scanner, Gitleaks, KICS), issues mapped to the OWASP Top 10, ISO 27001 and CWE, and a release decision by context of use. In a pair with Othmane Aliouali, supervised by Prof. Abdelhadi Zineddine.',
    points: ['98 findings → 3 proven issues', '3 JWT flaws fixed and tested', 'Blocking CI proven (merge refused)', '42-page report + demo video'],
    team: 'Pair',
  },
  {
    id: 'rgpd',
    short: 'AI & GDPR',
    meta: 'Digital ethics & law',
    title: 'GDPR / AI Act compliant AI system',
    desc: 'End-to-end legal and technical framework for a university AI assistant: GDPR analysis, legal basis, DPIA, AI Act classification (EU 2024/1689), RACI matrix, fairness audit and a Flask prototype. Grounded in Moroccan law (law 09-08, CNDP).',
    stack: ['GDPR', 'EU AI Act', 'Law 09-08', 'DPIA', 'Flask'],
  },
  {
    id: 'lexi',
    title: 'LEXI — Telegram legal assistant',
    desc: 'Chatbot that makes the Moroccan Labour Code (Law 65-99) accessible to everyone. n8n orchestration + Llama 3.3 70B via Groq, 30+ articles encoded, structured answers with penalties and advice. Multilingual FR / AR / Darija.',
  },
  {
    id: 'nas',
    meta: 'Network · tunnelling',
    title: 'Mobile NAS on Android',
    desc: 'Turning an Android smartphone into a network storage server (NAS): Flask server under Termux, Tailwind web interface, secure Internet access through an Ngrok tunnel (Pyngrok), no root needed.',
  },
  {
    id: 'ayyur',
    title: 'Ayyur — the machines we left behind',
    desc: 'Our answer to the NASA challenge “Abandoned but not Forgotten”: telling children the story of the hardware NASA has left on the Moon, on Mars and in deep space since the 1960s. “Some machines stopped working. Their stories never did.” The interactive web app offers three exploration paths: the Moon (4 stories), Mars (5 stories) and deep space (4 stories). Each machine (Spirit, Opportunity, Ingenuity, Voyager 1…) has its own card: exact position on a 3D globe (for example Spirit in Gusev crater), mission timeline, official NASA/JPL photos and what it taught us. To hook younger kids: mini-games, quizzes and collectible cards. A team of five engineering students from ENSA Béni Mellal, selected among the three teams kept at the local stage, then named Global Nominee for global judging.',
    stack: ['Web app', 'Interactive 3D globe', 'Mission timelines', 'Mini-games & quizzes', 'NASA/JPL images', 'FR / multilingual'],
    points: ['Global Nominee NASA Space Apps 2026', 'Top 3 at the Béni Mellal local stage', '13 stories: Moon, Mars, deep space', '3D globe, timelines, quizzes, collectible cards'],
    team: 'Team of 5',
  },
  {
    id: 'najda',
    meta: 'Decision support · humanitarian · security · MTSPC26',
    title: 'NAJDA — Secure humanitarian distribution platform',
    desc: 'Multi-role web and mobile platform (super admin, warehouse manager, field distributor) to organise humanitarian aid in the Béni Mellal-Khénifra region. Three-step decision engine: AHP to weight the criteria, TOPSIS to rank the villages (douars), then a capacitated multi-depot VRP (OR-Tools, Guided Local Search). Defence in depth: Keycloak SSO, role management, immutable PostgreSQL audit log (SHA-256), TLS 1.3, AES-256 encryption (pgcrypto), PKI, geofencing. Offline-first field app with biometric login, OSRM mapping, FR / AR / EN interface. Presented at the Moroccan TSP Competition 2026, in a pair with Azddine Elhamdaoui, supervised by Pr. Mohammed Ennahbaoui.',
    points: ['−16.5% route cost (268 km vs 312 km)', 'Registry of 2,485 villages', 'Decision cycle < 4 min', 'Ranking stable within ±20% (checked with SAW and VIKOR)'],
    team: 'Pair',
  },
  {
    id: 'cvmaker',
    meta: 'SaaS · in production',
    desc: 'Web app for building CVs with Supabase persistence, a suite of 8 AI features (Express backend + Anthropic SDK), Moroccan bank transfer payment and an admin dashboard.',
    points: ['8 AI features (Claude API)', 'Moroccan bank transfer payment', 'Full admin dashboard', 'Supabase persistence'],
  },
  {
    id: 'gala',
    short: 'Gala ticketing',
    meta: 'QUARK Club · in production · 2026',
    title: 'QUARK Gala ticketing',
    desc: 'Ticketing web app for the QUARK Club’s traditional evening: sign-up, payment by transfer or cash, QR code ticket, scanning at the door and the shuttle list. Team area to approve sign-ups.',
    points: ['QR ticket + scan at the door', 'Approval back office'],
  },
  {
    id: 'raqibe',
    meta: '“Imagine your startup” workshop · CEO · December 2026',
    title: 'Raqibe — the cold-chain guardian',
    desc: 'Startup project against cold-chain losses, launched on milk collection centres in the Tadla region: a power cut at 9 pm, discovered at 7 am, costs about 10,000 MAD of rejected milk. Raqibe monitors (a box at about 480 MAD, two probes, 24 h battery and GSM, it keeps running during the outage), predicts the time left before the milk is rejected, acts (voice message in Darija, escalation up to the refrigeration technician) and proves: ECDSA-signed, chained readings that the dairy, the insurer or ONSSA can verify. Software MVP demonstrated with a simulated box, attacks replayed (replay, deleted reading, fake box, probe in ice), Lean Startup plan, business model and funding request. Team of 5, where I was CEO, supervised by Prof. A. Abouhilal.',
    stack: ['ESP32', 'FastAPI', 'ECDSA P-256', 'PWA', 'Darija voice', 'Lean Startup'],
    points: ['“2.8 h before rejection” shown during the outage', 'Signed, chained readings · attacks replayed', 'Voice alert in Darija · 3 languages', 'Pitch: 600,000 MAD for 60 pilot sites'],
    team: 'Team of 5',
  },
]

export const wings = {
  ai: { label: 'AI & Machine Learning' },
  cyber: { label: 'Cybersecurity · Compliance · Responsible AI' },
  sys: { label: 'Systems · Optimisation · Full-Stack' },
}

export const ctf = [
  { rank: '1st', detail: 'individual ranking, 12,450 pts · team L3ALAMIYA: tied 2nd' },
  { detail: 'team Ayyur, top 3 at the Béni Mellal stage then Global Nominee. Challenge “Abandoned but not Forgotten”: 3D globe, 13 stories of NASA machines, quizzes and mini-games for kids. Global finalists announced on 17 December' },
  { rank: '88th/1071', detail: 'team CHIL4, 47th/193 schools, 1,173 pts. Offensive AI, multi-domain AD, ICS/SCADA forensics' },
  { rank: '3rd', detail: 'Municipalities category, 1,503 municipalities (LKH-3, OR-Tools)' },
  { detail: '89th/1052 teams (Legends). Web/Pwn/Rev/Crypto/Forensics' },
  { rank: '74th/384', detail: '49th/270 student division. Web/OSINT/Pwn/Rev/Crypto' },
  {},
  { rank: '7th', event: 'CTF Faculty of Sciences Tétouan', detail: '1st edition, SecDojo labs. Team L3ALAMIYA' },
]

export const timeline = [
  {
    group: 'Work experience',
    items: [
      { date: 'Jul–Aug 2026', title: 'Cybersecurity intern — CMRPI / Espace Maroc Cyberconfiance', text: 'Hybrid. Designed a cyber maturity self-assessment platform for Moroccan SMEs: CMRPI/AUSIM, ISO/IEC 27001:2022, NIST CSF 2.0 and law 09-08 frameworks, scoring engine, prioritised recommendations, PDF reports; 52 tests, 90% coverage, GitHub Actions CI.' },
      { date: 'Jul–Aug 2025', title: 'AI & Web Development intern — BEYONDCOM', text: 'Casablanca. Built PhotoEvent-AI: an event face recognition platform in production (YOLOv8, ArcFace, MERN), biometric data encrypted with AES-256.' },
      { date: 'Aug 2024', title: 'Intern — Barid Bank', text: 'Casablanca. Observed bank branch operations, introduction to procedures and customer service.' },
    ],
  },
  {
    group: 'Activities & involvement',
    items: [
      { date: 'Nov 2026', text: 'NASA’s international hackathon, Béni Mellal local stage (workshops from 14 November). With Imad El Ades, Salah Atmane, Haytame El Atraoui and Othmane Karim, team Ayyur: selected among the 3 teams kept locally, then named Global Nominee. Challenge “Abandoned but not Forgotten”: an interactive app telling children the story of the machines left on the Moon, on Mars and in deep space (Spirit, Opportunity, Ingenuity, Voyager 1), with a 3D globe, timelines, quizzes, mini-games and collectible cards. Next step: global finalists on 17 December, winners on 26 January 2027.' },
      { date: 'Oct 2026', text: 'Recruiting hackathon by the Düsseldorf AI Lab: in a few hours, an MVP that automatically matches delivery notes with invoices for a car dealer, built with an AI agent as a teammate.' },
      { date: 'Oct 2025 – present', title: 'President — QUARK Club', text: 'ENSA Béni Mellal. After leading the creative team (Dec 2022) and serving as secretary general (Dec 2023 – Nov 2025). Astronomy, science and events club: 50+ members, an 8-unit board. Beyond The Horizon (stargazing in Oukaïmden), Microsoft Tech Day (4 editions with Morocco Microsoft Community, 4th edition led and moderated in February 2026), Open Air Cinema, CTF training, Quark Astro-Fest, traditional gala.' },
      { date: '2024 – present', title: 'Co-founder — No Internet', text: 'Nature trips built around digital detox: mountain getaways in the High Atlas where participants switch off their phones and social media. 3 editions so far, including Imsefrane – Zaouiat Ahansal (alt. 1,868 m): hiking, a traditional Ahwach evening, camping under tents.' },
      { date: 'Aug 2024 – present', title: "Founder — l'FunGame", text: '50+ students & professionals a month. Active and growing networking.' },
      { date: 'Jul 2024 – present', title: 'Motatawi3 — volunteer then team lead (Anfa club)', text: 'Casablanca. National volunteering programme: first at a public hospital (welcoming and guiding patients), then leading a team of volunteers from the Motatawi3 Anfa club helping families in need.' },
    ],
  },
  {
    group: 'Education',
    items: [
      { date: 'Sept 2024 – present', title: 'Engineering degree — Cybersecurity & AI (IACS) · final year', text: 'ENSA Béni Mellal, Sultan Moulay Slimane University. Final-year internship from February 2027.' },
      { date: 'Sept 2022 – June 2024', title: 'Integrated preparatory classes — ENSA Béni Mellal' },
      { date: 'Sept 2021 – June 2022', title: 'Scientific Baccalaureate (BIOF) — Lycée Chawki, Casablanca' },
    ],
  },
  {
    group: 'Certifications',
    items: [
      {},
      { date: 'Courses', text: 'Certified courses.' },
    ],
  },
]

export const skills = [
  {
    items: ['Active Directory pentesting (RBCD, S4U2Proxy, trusts)', 'Web exploitation & Burp Suite', 'Nmap, Wireshark, forensics & DFIR (Splunk)', 'AI security: adversarial attacks (FGSM, PGD), prompt injection, MCP security', 'GRC & audit: ISO/IEC 27001, NIST CSF 2.0, ISO 19011, law 09-08, law 05-20, OpenVAS', 'Linux hardening, IAM (Keycloak, JWT, RBAC)', 'Smart contracts: Solidity, Foundry, Slither', 'Honeypot · SIEM'],
  },
  {
    group: 'AI & Data',
    items: ['NLP & transformers (BERT, fine-tuning, Hugging Face)', 'RAG pipelines (ChromaDB), LLMs: Claude, GPT-4o mini, Gemma/Ollama · agents, LangChain, MCP', 'Computer vision: YOLOv8, ArcFace, OpenCV, OCR', 'Optimisation: OR-Tools, LKH-3, AHP/TOPSIS, VRP', 'PyTorch, TensorFlow, R / Tidymodels', 'Big Data: Spark (ML, Streaming), Hadoop, Kafka', 'Evaluation: WER, ROUGE, Precision@k, Locust load tests'],
  },
  {
    group: 'Full-Stack & Systems',
    items: ['React / React Native, Next.js, MERN, Vite', 'FastAPI, Flask, Streamlit, Express, NestJS, Node.js', 'MongoDB, PostgreSQL, SQLite, Supabase, Firestore', 'Linux, Docker, CI/CD (GitHub Actions), pytest, n8n', 'Redis, Cloudinary', 'LaTeX, technical & legal writing FR/EN'],
  },
]

export const languages = 'Arabic (native) · French (fluent) · English (intermediate)'
