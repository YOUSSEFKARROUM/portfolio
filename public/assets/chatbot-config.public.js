/* ============================================================
   Configuration PUBLIQUE de YAK-bot — ce fichier EST versionné et déployé.
   Aucune clé ici : seulement l'URL du proxy, qui n'est pas un secret.
   La clé, le modèle, le prompt système et les limites de débit vivent
   dans le Worker Cloudflare (voir worker/yak-bot-proxy.js).
   ============================================================ */
window.YAK_CHATBOT_CONFIG = {
  proxyUrl: "https://yak-bot-proxy.yak-bot-yk.workers.dev",
  // Passe à true une fois le Worker durci déployé : le prompt système
  // ne sera plus envoyé par le navigateur (le Worker l'ajoute lui-même).
  serverPrompt: false
};
