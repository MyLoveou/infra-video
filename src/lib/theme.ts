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

export function resolveTheme(name: string | undefined): Theme {
  return THEMES[name ?? 'dark'] ?? THEMES.dark
}
