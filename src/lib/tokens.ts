/**
 * TEMPORARY design tokens — single source of truth for BetterInvest (FE-16).
 *
 * These values are neutral working placeholders only. They intentionally do NOT
 * match any of the open design tracks ("Énergie & bienveillance",
 * "Esprit club & complicité", "Pop, clair & structuré").
 *
 * When a track is chosen, replace VALUES here (and mirror HSL channels in
 * `global.css`) without renaming the semantic token keys already used by UI.
 *
 * Light / dark: both modes are supported via these names. Whether the Settings
 * screen follows the system appearance or a manual preference is still open
 * until the design charter confirms it (see product §6.2).
 *
 * Typography: sizes use the default NativeWind / rem scale so they follow the
 * device text-size setting. Do not introduce custom brand fonts here.
 */

export const TEMPORARY_TOKENS = {
  /**
   * Semantic colors as HSL channels (no `hsl()` wrapper) for CSS variables.
   * `gain` / `loss` / `neutral` (FE-25) are neutral placeholders on purpose:
   * no green/red until the charter is chosen. GainLoss never relies on them alone.
   */
  colorChannels: {
    light: {
      background: "0 0% 100%",
      foreground: "0 0% 9%",
      card: "0 0% 100%",
      "card-foreground": "0 0% 9%",
      popover: "0 0% 100%",
      "popover-foreground": "0 0% 9%",
      primary: "0 0% 12%",
      "primary-foreground": "0 0% 98%",
      secondary: "0 0% 96%",
      "secondary-foreground": "0 0% 12%",
      muted: "0 0% 96%",
      "muted-foreground": "0 0% 42%",
      accent: "0 0% 94%",
      "accent-foreground": "0 0% 12%",
      destructive: "0 72% 51%",
      "destructive-foreground": "0 0% 98%",
      border: "0 0% 90%",
      input: "0 0% 90%",
      ring: "0 0% 60%",
      gain: "0 0% 9%",
      loss: "0 0% 9%",
      neutral: "0 0% 42%",
    },
    dark: {
      background: "0 0% 7%",
      foreground: "0 0% 96%",
      card: "0 0% 9%",
      "card-foreground": "0 0% 96%",
      popover: "0 0% 9%",
      "popover-foreground": "0 0% 96%",
      primary: "0 0% 96%",
      "primary-foreground": "0 0% 10%",
      secondary: "0 0% 16%",
      "secondary-foreground": "0 0% 96%",
      muted: "0 0% 16%",
      "muted-foreground": "0 0% 64%",
      accent: "0 0% 18%",
      "accent-foreground": "0 0% 96%",
      destructive: "0 62% 45%",
      "destructive-foreground": "0 0% 98%",
      border: "0 0% 18%",
      input: "0 0% 18%",
      ring: "0 0% 45%",
      gain: "0 0% 96%",
      loss: "0 0% 96%",
      neutral: "0 0% 64%",
    },
  },
  /** Base corner radius (rem). Tailwind maps lg/md/sm from this. */
  radius: "0.625rem",
  /**
   * Spacing scale (rem) — consume via Tailwind `spacing-*` / gap / padding
   * tokens extended in `tailwind.config.js`.
   */
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
  },
  /**
   * Type scale (rem) — relative units so OS font scaling applies.
   * No custom font families (Forager / Area out of scope until charter).
   */
  typography: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
  },
} as const;

function hsl(channels: string): string {
  return `hsl(${channels})`;
}

const light = TEMPORARY_TOKENS.colorChannels.light;
const dark = TEMPORARY_TOKENS.colorChannels.dark;

export const THEME = {
  light: {
    background: hsl(light.background),
    foreground: hsl(light.foreground),
    card: hsl(light.card),
    cardForeground: hsl(light["card-foreground"]),
    popover: hsl(light.popover),
    popoverForeground: hsl(light["popover-foreground"]),
    primary: hsl(light.primary),
    primaryForeground: hsl(light["primary-foreground"]),
    secondary: hsl(light.secondary),
    secondaryForeground: hsl(light["secondary-foreground"]),
    muted: hsl(light.muted),
    mutedForeground: hsl(light["muted-foreground"]),
    accent: hsl(light.accent),
    accentForeground: hsl(light["accent-foreground"]),
    destructive: hsl(light.destructive),
    destructiveForeground: hsl(light["destructive-foreground"]),
    border: hsl(light.border),
    input: hsl(light.input),
    ring: hsl(light.ring),
    gain: hsl(light.gain),
    loss: hsl(light.loss),
    neutral: hsl(light.neutral),
    radius: TEMPORARY_TOKENS.radius,
  },
  dark: {
    background: hsl(dark.background),
    foreground: hsl(dark.foreground),
    card: hsl(dark.card),
    cardForeground: hsl(dark["card-foreground"]),
    popover: hsl(dark.popover),
    popoverForeground: hsl(dark["popover-foreground"]),
    primary: hsl(dark.primary),
    primaryForeground: hsl(dark["primary-foreground"]),
    secondary: hsl(dark.secondary),
    secondaryForeground: hsl(dark["secondary-foreground"]),
    muted: hsl(dark.muted),
    mutedForeground: hsl(dark["muted-foreground"]),
    accent: hsl(dark.accent),
    accentForeground: hsl(dark["accent-foreground"]),
    destructive: hsl(dark.destructive),
    destructiveForeground: hsl(dark["destructive-foreground"]),
    border: hsl(dark.border),
    input: hsl(dark.input),
    ring: hsl(dark.ring),
    gain: hsl(dark.gain),
    loss: hsl(dark.loss),
    neutral: hsl(dark.neutral),
    radius: TEMPORARY_TOKENS.radius,
  },
} as const;
