# Design tokens (temporaires)

Point d’entrée unique des tokens sémantiques BetterInvest (**FE-16**), branché sur NativeWind / React Native Reusables (**FE-15**).

## Fichier canonique

- `src/lib/tokens.ts` — `TEMPORARY_TOKENS` (couleurs, rayons, espacements, typo) + `THEME`
- `src/lib/theme.ts` — `NAV_THEME` dérivé pour React Navigation / Expo Router
- Miroir CSS requis par NativeWind : `global.css` (mêmes canaux HSL / rem)
- Mapping Tailwind : `tailwind.config.js` (`primary`, `background`, `spacing`, `fontSize`, `borderRadius`)

Changer une **valeur** (pas le nom du token) suffit à mettre à jour les composants qui consomment `bg-primary`, `text-foreground`, `p-md`, etc.

## Valeurs provisoires

Les valeurs actuelles sont des **neutres de travail**, marquées `TEMPORARY` dans le code. Elles ne reprennent aucune des trois pistes DA ouvertes :

1. Énergie & bienveillance  
2. Esprit club & complicité  
3. Pop, clair & structuré  

Pas de police Forager ni Area. L’échelle de texte utilise des `rem` pour suivre la taille système du téléphone.

## Variations (gain / perte)

`gain`, `loss` et `neutral` (**FE-25**, utilisés par `GainLoss`) ont des valeurs **neutres provisoires** : pas de vert de hausse ni de rouge de baisse tant que la charte n’est pas choisie. Le sens d’une variation ne repose jamais sur la couleur seule (signe + flèche + libellé d’accessibilité).

## Clair / sombre

Les noms sémantiques couvrent les deux modes (`:root` et `.dark:root`).  
Le choix final (suivi du système vs préférence manuelle dans Réglages 6.2) **reste ouvert** jusqu’à validation de la charte.

Preview locale : route `/tokens-preview` (bascule light ↔ dark sans recompiler les composants).

## À ne pas faire ici

- Ne pas figer une piste DA ni ses hex / polices
- Ne pas disperser des couleurs brutes dans les composants
- Ne pas aligner `BrandTitle` (issue dédiée)
