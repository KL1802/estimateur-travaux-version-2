import { useState } from "react";

const files = [
  {
    name: "package.json",
    path: "package.json",
    content: `{
  "name": "estimateur-travaux",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.4.0"
  }
}`
  },
  {
    name: "vite.config.js",
    path: "vite.config.js",
    content: `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`
  },
  {
    name: "index.html",
    path: "index.html",
    content: `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Estimateur de Travaux — Avenir Rénovations</title>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f9fafb; color: #1a1a1a; }
      input, select, textarea, button { font-family: inherit; }
      input, select, textarea { border: 0.5px solid #d1d5db; border-radius: 8px; outline: none; background: #fff; color: #1a1a1a; }
      input:focus, select:focus, textarea:focus { border-color: #6b7280; }
      :root {
        --color-background-primary: #ffffff;
        --color-background-secondary: #f3f4f6;
        --color-text-primary: #111827;
        --color-text-secondary: #6b7280;
        --color-border-tertiary: rgba(0,0,0,0.12);
        --color-border-secondary: rgba(0,0,0,0.25);
        --color-border-primary: rgba(0,0,0,0.4);
        --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        --border-radius-md: 8px;
        --border-radius-lg: 12px;
      }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`
  },
  {
    name: "src/main.jsx",
    path: "src/main.jsx",
    content: `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`
  },
  {
    name: "src/App.jsx",
    path: "src/App.jsx",
    content: `// INSTRUCTIONS :
// 1. Allez dans la conversation Claude
// 2. Sur l'artifact "Estimateur de Travaux IA — Pro + Financement"
//    cliquez sur les "..." en haut à droite puis "Copier le code"
// 3. Remplacez TOUT le contenu de ce fichier par le code copié
//
// ⚠️ Remplacez aussi cette ligne dans le code :
//   fetch("https://api.anthropic.com/v1/messages", { ... })
// par :
//   fetch("/api/chat", { ... })
// (pour que la clé API reste sécurisée côté serveur)`
  },
  {
    name: "api/chat.js",
    path: "api/chat.js",
    content: `// Fonction serverless Vercel — protège votre clé API
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(req.body),
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}`
  },
  {
    name: "vercel.json",
    path: "vercel.json",
    content: `{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}`
  },
  {
    name: ".gitignore",
    path: ".gitignore",
    content: `node_modules
dist
.env
.env.local
.DS_Store`
  }
];

const steps = [
  {
    num: 1, title: "Créer les fichiers du projet", color: "#1d4ed8", bg: "#eff6ff",
    items: [
      "Créez un dossier sur votre ordinateur nommé estimateur-travaux",
      "Créez les fichiers listés ci-dessous en respectant exactement les noms et chemins",
      "Pour src/App.jsx : dans Claude, cliquez ··· sur l'artifact > Copier le code, et collez tout le contenu dans ce fichier",
      "Dans src/App.jsx remplacez fetch(\"https://api.anthropic.com/v1/messages\") par fetch(\"/api/chat\") — c'est la seule modification à faire"
    ]
  },
  {
    num: 2, title: "Créer un dépôt GitHub", color: "#15803d", bg: "#f0fdf4",
    items: [
      "Créez un compte gratuit sur github.com si ce n'est pas déjà fait",
      "Cliquez le bouton vert « New » pour créer un nouveau repository",
      "Nommez-le estimateur-travaux, laissez-le en Private, cliquez Create repository",
      "Cliquez « uploading an existing file », glissez tous vos fichiers et dossiers",
      "Cliquez « Commit changes » pour valider"
    ]
  },
  {
    num: 3, title: "Obtenir une clé API Anthropic", color: "#7c3aed", bg: "#f5f3ff",
    items: [
      "Allez sur platform.anthropic.com et créez un compte",
      "Dans le menu, allez dans « API Keys » et cliquez « Create Key »",
      "Copiez la clé (commence par sk-ant-...) et gardez-la précieusement",
      "⚠️ Ne partagez jamais cette clé — elle sera ajoutée en secret sur Vercel"
    ]
  },
  {
    num: 4, title: "Déployer sur Vercel", color: "#b45309", bg: "#fffbeb",
    items: [
      "Allez sur vercel.com et connectez-vous avec votre compte GitHub",
      "Cliquez « Add New Project » et sélectionnez le repo estimateur-travaux",
      "Avant de cliquer Deploy, ouvrez « Environment Variables »",
      "Ajoutez : ANTHROPIC_API_KEY = votre clé sk-ant-... puis cliquez Add",
      "Cliquez « Deploy » — en 2-3 minutes votre app est en ligne !"
    ]
  }
];

export default function Guide() {
  const [copied, setCopied] = useState(null);
  const [openFile, setOpenFile] = useState(null);

  const copy = (content, name) => {
    navigator.clipboard.writeText(content);
    setCopied(name);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 680, margin: "0 auto", padding: "1.5rem 1rem" }}>
      <h1 style={{ fontSize: 20, fontWeight: 500, marginBottom: 4, color: "#111" }}>Guide de déploiement sur Vercel</h1>
      <p style={{ fontSize: 13, color: "#666", marginBottom: 24 }}>Estimateur de Travaux — Avenir Rénovations</p>

      {steps.map(s => (
        <div key={s.num} style={{ marginBottom: 12, border: "0.5px solid #e5e7eb", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ background: s.bg, padding: "10px 14px", borderBottom: "0.5px solid #e5e7eb", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 24, height: 24, borderRadius: "50%", background: s.color, color: "#fff", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{s.num}</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: s.color }}>{s.title}</span>
          </div>
          <div style={{ padding: "10px 14px" }}>
            {s.items.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 13, color: "#111", alignItems: "flex-start" }}>
                <span style={{ color: s.color, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}.</span>
                <span style={{ lineHeight: 1.5 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <h2 style={{ fontSize: 15, fontWeight: 500, margin: "20px 0 4px", color: "#111" }}>Fichiers à créer</h2>
      <p style={{ fontSize: 12, color: "#666", marginBottom: 12 }}>Cliquez sur un fichier pour voir son contenu et le copier.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {files.map(f => (
          <div key={f.name} style={{ border: "0.5px solid #e5e7eb", borderRadius: 8, overflow: "hidden" }}>
            <div onClick={() => setOpenFile(openFile === f.name ? null : f.name)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", cursor: "pointer", background: openFile === f.name ? "#f3f4f6" : "#fff", userSelect: "none" }}>
              <code style={{ fontSize: 13, color: "#1d4ed8" }}>{f.path}</code>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                {openFile === f.name && (
                  <button onClick={e => { e.stopPropagation(); copy(f.content, f.name); }} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 6, border: "0.5px solid #d1d5db", background: copied === f.name ? "#f0fdf4" : "#fff", cursor: "pointer", color: copied === f.name ? "#15803d" : "#374151", fontWeight: 500 }}>
                    {copied === f.name ? "✓ Copié !" : "Copier"}
                  </button>
                )}
                <span style={{ fontSize: 12, color: "#6b7280" }}>{openFile === f.name ? "▲" : "▼"}</span>
              </div>
            </div>
            {openFile === f.name && (
              <pre style={{ margin: 0, padding: "10px 12px", fontSize: 11, background: "#1e1e2e", color: "#cdd6f4", overflowX: "auto", lineHeight: 1.6, maxHeight: 280, overflowY: "auto", whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
                {f.content}
              </pre>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 16, background: "#1e1e2e", borderRadius: 10, padding: "12px 16px" }}>
        <p style={{ fontSize: 12, color: "#a6adc8", marginBottom: 8, fontWeight: 500 }}>Structure du projet</p>
        <pre style={{ fontSize: 12, color: "#cdd6f4", lineHeight: 1.8, margin: 0 }}>{`estimateur-travaux/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
├── api/
│   └── chat.js        ← protège votre clé API
└── src/
    ├── main.jsx
    └── App.jsx        ← collez le code de Claude ici`}</pre>
      </div>

      <div style={{ marginTop: 12, background: "#fef9c3", border: "0.5px solid #fde047", borderRadius: 10, padding: "10px 14px" }}>
        <p style={{ fontSize: 13, fontWeight: 500, color: "#854d0e", marginBottom: 4 }}>Besoin d'aide ?</p>
        <p style={{ fontSize: 12, color: "#92400e", lineHeight: 1.6 }}>Si vous bloquez sur une étape, revenez dans cette conversation et décrivez où vous êtes bloqué. Je vous guiderai pas à pas.</p>
      </div>
    </div>
  );
}
