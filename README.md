# Rosset Gaulejac - Site Web

Site web portfolio pour Rosset Gaulejac, joaillier créateur à Saint-Germain-des-Prés, Paris.

## 🚀 Technologies

- **Next.js 14** avec App Router
- **TypeScript**
- **Tailwind CSS**
- **Strapi v4** (CMS headless)

## 📦 Installation

1. Installez les dépendances :

```bash
npm install
```

2. Créez un fichier `.env.local` à la racine du projet :

```env
NEXT_PUBLIC_CMS_URL=http://localhost:1337
```

3. Démarrez le serveur de développement :

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📁 Structure du projet

```
app/
  ├── layout.tsx          # Layout principal
  ├── page.tsx            # Page d'accueil
  ├── creations/          # Pages des créations
  │   ├── page.tsx        # Galerie
  │   └── [slug]/         # Page détail
  ├── sur-mesure/         # Page sur-mesure
  ├── atelier/            # Page atelier
  └── contact/            # Page contact

components/
  ├── layout/             # Header, Footer
  ├── bijou/              # Composants bijoux
  └── creations/          # Composants galerie

lib/
  ├── types.ts            # Types TypeScript
  ├── cms.ts              # Fonctions d'appel API Strapi
  └── utils.ts            # Utilitaires
```

## 📝 Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Compile le projet pour la production
- `npm run start` - Démarre le serveur de production
- `npm run lint` - Lance le linter

## 🔗 Liens utiles

- Documentation Next.js : https://nextjs.org/docs
- Documentation Strapi : https://docs.strapi.io
- Documentation Tailwind : https://tailwindcss.com/docs

