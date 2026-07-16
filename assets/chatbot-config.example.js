/* ============================================================
   Configuration de YAK-bot — MODÈLE
   1. Copie ce fichier :  assets/chatbot-config.example.js  →  assets/chatbot-config.js
   2. Colle ta clé Groq (https://console.groq.com/keys) dans apiKey.
   3. Ne commite JAMAIS chatbot-config.js (déjà exclu par .gitignore).

   ⚠️ Sur un site public, toute clé présente ici est lisible par les
   visiteurs. Pour un déploiement public, préfère proxyUrl (proxy
   serverless qui garde la clé côté serveur) et laisse apiKey vide.
   ============================================================ */
window.YAK_CHATBOT_CONFIG = {
  apiKey: "gsk_COLLE_TA_CLE_ICI",   // clé API Groq du propriétaire
  proxyUrl: "",                      // optionnel : URL d'un proxy serverless (prioritaire sur apiKey)
  model: "llama-3.3-70b-versatile"   // optionnel
};
