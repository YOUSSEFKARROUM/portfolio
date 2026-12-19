// Champs purement visuels des études de cas (le texte reste dans content.js).
// flow : étapes du pipeline animé. media : { type: 'video'|'image', src, poster?, alt }
// déposer les fichiers dans public/media/ (ex. src: 'media/piclearn.mp4').
export const caseStudies = {
  piclearn: { flow: ['Photo du cours', 'OpenCV', 'PaddleOCR', 'RAG · ChromaDB', 'GPT-4o mini', 'Quiz · flashcards · SM-2'], flowEn: ['Course photo', 'OpenCV', 'PaddleOCR', 'RAG · ChromaDB', 'GPT-4o mini', 'Quiz · flashcards · SM-2'] },
  photoevent: { flow: ['Photo d’événement', 'YOLOv8 · visages', 'ArcFace R100 · 512D', 'Matching', 'AES-256 · RGPD', 'Galerie du participant'], flowEn: ['Event photo', 'YOLOv8 · faces', 'ArcFace R100 · 512D', 'Matching', 'AES-256 · GDPR', 'Participant gallery'] },
  campusfund: { flow: ['Campagne en tranches', 'Preuve (facture, photos)', 'Vote DAO · ERC20Votes', 'Multisig 2 sur 3', 'Déblocage ou remboursement'], flowEn: ['Campaign in tranches', 'Proof (invoice, photos)', 'DAO vote · ERC20Votes', '2-of-3 multisig', 'Release or refund'] },
  cmrpi: { flow: ['25 questions · 5 domaines', 'Score de maturité', 'Domaines faibles', 'Recommandations priorisées', 'Rapport PDF'], flowEn: ['25 questions · 5 domains', 'Maturity score', 'Weakest domains', 'Prioritised advice', 'PDF report'] },
  ayyur: { flow: ['Archives NASA/JPL', '13 histoires', 'Globe 3D · chronologies', 'Quiz · cartes', 'Enfants curieux'], flowEn: ['NASA/JPL archives', '13 stories', '3D globe · timelines', 'Quizzes · cards', 'Curious kids'] },
  najda: { flow: ['Besoins des douars', 'AHP · critères', 'TOPSIS · priorités', 'VRP · OR-Tools', 'Distribution sécurisée'], flowEn: ['Village needs', 'AHP · criteria', 'TOPSIS · priorities', 'VRP · OR-Tools', 'Secure distribution'] },
  aman: { flow: ['Alerte Wazuh', 'Champ non fiable', '5 agents · LangGraph', 'Défenses D0 → D5', 'Analyste : valider ou refuser'], flowEn: ['Wazuh alert', 'Untrusted field', '5 agents · LangGraph', 'Defences D0 → D5', 'Analyst: approve or refuse'] },
  juiceshop: { flow: ['Scan Trivy · 98', 'Triage manuel', '3 constats JWT', 'Correction + contre-audit', 'CI bloquante', 'Décision de livraison'], flowEn: ['Trivy scan · 98', 'Manual triage', '3 JWT issues', 'Fix + re-audit', 'Blocking CI', 'Release decision'] },
  computeruse: { flow: ['Consigne en français', 'Lecture du DOM', 'Qwen 3.5 4B · Ollama', 'Validation Pydantic', 'Accord de l’admin', 'Playwright écrit'], flowEn: ['Plain-language request', 'Read the DOM', 'Qwen 3.5 4B · Ollama', 'Pydantic validation', 'Admin approval', 'Playwright writes'] },
  raqibe: { flow: ['Sondes · courant', 'Relevé signé et chaîné', 'Temps avant refus', 'Vocal en darija', 'Frigoriste', 'Preuve pour la laiterie'], flowEn: ['Probes · power', 'Signed, chained reading', 'Time before rejection', 'Darija voice alert', 'Technician', 'Proof for the dairy'] },
  cvmaker: { flow: ['Saisie du CV', 'Supabase', '8 outils IA · Claude API', 'Paiement virement', 'Dashboard admin'], flowEn: ['CV input', 'Supabase', '8 AI tools · Claude API', 'Bank transfer payment', 'Admin dashboard'] },
}
