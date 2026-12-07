// Champs purement visuels des études de cas (le texte reste dans content.js).
// flow : étapes du pipeline animé. media : { type: 'video'|'image', src, poster?, alt }
// déposer les fichiers dans public/media/ (ex. src: 'media/piclearn.mp4').
export const caseStudies = {
  piclearn: { flow: ['Photo du cours', 'OpenCV', 'PaddleOCR', 'RAG · ChromaDB', 'GPT-4o mini', 'Quiz · flashcards · SM-2'] },
  photoevent: { flow: ['Photo d’événement', 'YOLOv8 · visages', 'ArcFace R100 · 512D', 'Matching', 'AES-256 · RGPD', 'Galerie du participant'] },
  campusfund: { flow: ['Campagne en tranches', 'Preuve (facture, photos)', 'Vote DAO · ERC20Votes', 'Multisig 2 sur 3', 'Déblocage ou remboursement'] },
  cmrpi: { flow: ['25 questions · 5 domaines', 'Score de maturité', 'Domaines faibles', 'Recommandations priorisées', 'Rapport PDF'] },
  ayyur: { flow: ['Archives NASA/JPL', '13 histoires', 'Globe 3D · chronologies', 'Quiz · cartes', 'Enfants curieux'] },
  najda: { flow: ['Besoins des douars', 'AHP · critères', 'TOPSIS · priorités', 'VRP · OR-Tools', 'Distribution sécurisée'] },
  cvmaker: { flow: ['Saisie du CV', 'Supabase', '8 outils IA · Claude API', 'Paiement virement', 'Dashboard admin'] },
}
