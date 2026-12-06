# Portfolio 3D — Youssef Ait Karroum

Un poste de travail en 3D (React Three Fiber) : on clique sur l'écran, la caméra zoome, et l'écran contient **AtlasOS**, un vrai mini‑OS (fenêtres, terminal interactif, apps Projets / CTF / Parcours / Compétences / Contact, YAK-bot).

- **Contenu** : tout est dans `src/data/content.js` (modifier un texte ici suffit).
- **3D** : `src/three/` (bureau, écran, hologramme du noyau, caméra).
- **OS** : `src/os/` (gestionnaire de fenêtres + apps).
- **Vue simple** : sur mobile, sans WebGL ou avec « mouvements réduits », l'OS s'affiche en plein écran sans 3D. Bouton « vue simple » sur desktop.
- **Chatbot** : `public/assets/chatbot.js` + `chatbot-config.public.js` (proxy Cloudflare). Exemple de config locale : `docs/chatbot-config.example.js`.

## Développer

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # sortie dans dist/
```

Le déploiement GitHub Pages se fait automatiquement à chaque push sur `main` (`.github/workflows/deploy.yml`).
