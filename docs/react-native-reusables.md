# React Native Reusables + NativeWind

Socle UI retenu pour BetterInvest (Expo SDK 58). NativeWind était déjà en place ; ce document décrit le branchement de [React Native Reusables](https://reactnativereusables.com/docs).

## Prérequis

- Node.js 22 LTS
- Expo SDK 58 / NativeWind v4
- Pas de dossiers `ios/` ni `android/` générés à la main (CNG)

## Installation déjà faite dans le dépôt

Dépendances principales :

```bash
npx expo install tailwindcss-animate class-variance-authority clsx tailwind-merge @rn-primitives/portal @rn-primitives/slot
```

Réglages :

| Fichier | Rôle |
|---|---|
| `metro.config.js` | `withNativeWind(..., { inlineRem: 16 })` |
| `global.css` | Variables CSS sémantiques (`--primary`, `--background`, …) |
| `tailwind.config.js` | Mapping des tokens + `darkMode: 'class'` |
| `components.json` | Config CLI Reusables / shadcn |
| `src/lib/utils.ts` | Helper `cn()` |
| `src/lib/theme.ts` | Thème clair / sombre pour React Navigation |
| `src/app/_layout.tsx` | `ThemeProvider` + `PortalHost` |

## Structure des composants

```
src/
  components/
    ui/           # Composants Reusables (Button, Text, …)
    BrandTitle.tsx
  lib/
    utils.ts
    theme.ts
  app/            # Routes Expo Router
```

Alias TypeScript : `@/*` → `src/*` (`tsconfig.json` + `components.json`).

## Ajouter un composant

```bash
npx @react-native-reusables/cli@latest add <nom>
# ou installation manuelle depuis la doc Reusables
```

Vérifier la config :

```bash
npx @react-native-reusables/cli@latest doctor
```

## Exemple local

L’écran d’accueil (`src/app/index.tsx`) affiche un `Button` Reusables stylé via NativeWind (`bg-primary`, etc.).

```bash
npm start
```

## Tokens design

Les valeurs de couleur actuelles sont neutres (socle Reusables). Le lot **FE-16** centralise et documente les tokens provisoires (clair / sombre, typo, espacements, rayons) sans figer une piste DA.
