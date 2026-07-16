/* ============================================================
   Configuration de YAK-bot — MODÈLE
   1. Copie ce fichier :  assets/chatbot-config.example.js  →  assets/chatbot-config.js
   2. Colle ta clé d'accès dans apiKey.
   3. Ne commite JAMAIS chatbot-config.js (déjà exclu par .gitignore).

   ⚠️ Sur un site public, toute clé présente ici est lisible par les
   visiteurs. Pour un déploiement public, préfère proxyUrl (proxy
   serverless qui garde la clé côté serveur) et laisse apiKey vide.
   ============================================================ */
window.YAK_CHATBOT_CONFIG = {
  apiKey: "COLLE_TA_CLE_ICI",   // clé d'accès du propriétaire
  proxyUrl: ""                   // optionnel : URL d'un proxy serverless (prioritaire sur apiKey)
  // "model" a une valeur par défaut définie dans chatbot.js — inutile de le préciser ici.
};
