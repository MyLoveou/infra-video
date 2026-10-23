export interface Theme {
  background: string
  backgroundGlow: string
  foreground: string
  muted: string
  accent: string
  accentSoft: string
  card: string
  border: string
}

const THEMES: Record<string, Theme> = {
  cinematic: {
    background: 'radial-gradient(circle at 15% 10%, #3b2f2f 0%, #120f0d 46%, #050403 100%)',
    backgroundGlow: 'radial-gradient(circle, rgba(251,191,36,0.24), transparent 62%)',
    foreground: '#fff7ed',
    muted: 'rgba(254,243,199,0.66)',
    accent: '#fbbf24',
    accentSoft: 'rgba(251,191,36,0.16)',
    card: 'rgba(28,25,23,0.76)',
    border: 'rgba(251,191,36,0.24)',
  },
  editorial: {
    background: 'linear-gradient(135deg, #f8f5ee 0%, #efe9dc 52%, #e7dfcf 100%)',
    backgroundGlow: 'radial-gradient(circle, rgba(185,28,28,0.14), transparent 60%)',
    foreground: '#1c1917',
    muted: 'rgba(68,64,60,0.68)',
    accent: '#b91c1c',
    accentSoft: 'rgba(185,28,28,0.1)',
    card: 'rgba(255,255,255,0.82)',
    border: 'rgba(120,113,108,0.32)',
  },
  neon: {
    background: 'radial-gradient(circle at 80% 10%, #312e81 0%, #0f0720 46%, #05020c 100%)',
    backgroundGlow: 'radial-gradient(circle, rgba(34,211,238,0.28), transparent 62%)',
    foreground: '#ecfeff',
    muted: 'rgba(165,243,252,0.66)',
    accent: '#22d3ee',
    accentSoft: 'rgba(34,211,238,0.16)',
    card: 'rgba(15,23,42,0.74)',
    border: 'rgba(34,211,238,0.28)',
  },
  dark: {
    background: 'radial-gradient(circle at 20% 10%, #1e3a5f 0%, #0b1220 45%, #060a12 100%)',
    backgroundGlow: 'radial-gradient(circle, rgba(96,165,250,0.28), transparent 62%)',
    foreground: '#f8fafc',
    muted: 'rgba(226,232,240,0.68)',
    accent: '#60a5fa',
    accentSoft: 'rgba(96,165,250,0.16)',
    card: 'rgba(15,23,42,0.72)',
    border: 'rgba(148,163,184,0.28)',
  },
  light: {
    background: 'radial-gradient(circle at 20% 10%, #dbeafe 0%, #f8fafc 48%, #eef2ff 100%)',
    backgroundGlow: 'radial-gradient(circle, rgba(37,99,235,0.16), transparent 62%)',
    foreground: '#0f172a',
    muted: 'rgba(51,65,85,0.68)',
    accent: '#2563eb',
    accentSoft: 'rgba(37,99,235,0.12)',
    card: 'rgba(255,255,255,0.82)',
    border: 'rgba(148,163,184,0.4)',
  },
}

export const THEME_NAMES = Object.freeze(Object.keys(THEMES))

export function resolveTheme(name: string | undefined): Theme {
  return THEMES[name ?? 'dark'] ?? THEMES.dark
}
