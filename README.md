# Portfolio 3D — Youssef Ait Karroum

Un poste de travail en 3D (React Three Fiber) : on clique sur l'écran, la caméra zoome, et l'écran contient **AtlasOS**, un vrai mini‑OS (fenêtres, terminal interactif, apps Projets / CTF / Parcours / Compétences / Contact, YAK-bot).

- **Contenu** : tout est dans `src/data/content.js` (modifier un texte ici suffit).
- **3D** : `src/three/` (bureau, écran, hologramme du noyau, caméra).
- **OS** : `src/os/` (gestionnaire de fenêtres + apps).
- **Vue simple** : sur mobile, sans WebGL ou avec « mouvements réduits », l'OS s'affiche en plein écran sans 3D. Bouton « vue simple » sur desktop.
- **Chatbot** : `public/assets/chatbot.js` + `chatbot-config.public.js` (URL du proxy uniquement). Le proxy Cloudflare durci est dans `worker/`.

## Développer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # sortie dans dist/
```

Le déploiement GitHub Pages se fait automatiquement à chaque push sur `main` (`.github/workflows/deploy.yml`).

## Sécurité

- **CSP** injectée au build par `vite.config.js` (balise `<meta>`, GitHub Pages ne permettant pas d'en-têtes HTTP). `script-src 'self'` : aucun script inline ni CDN.
- **Aucune clé dans le site** : la clé du fournisseur IA vit uniquement dans le Worker (`wrangler secret put LLM_API_KEY`).
- **Proxy YAK-bot** (`worker/yak-bot-proxy.js`) : origines autorisées, limite de débit par IP, modèle / `max_tokens` / prompt système fixés côté serveur, messages `system` du client ignorés, taille des requêtes bornée.

### Déployer le Worker

```bash
cd worker
npx wrangler deploy                 # nécessite wrangler >= 4.36
npx wrangler secret put LLM_API_KEY # colle la clé (jamais dans le repo)
```

Puis passe `serverPrompt: true` dans `public/assets/chatbot-config.public.js` : le navigateur n'enverra plus le prompt système.
