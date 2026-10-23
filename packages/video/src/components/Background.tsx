import type { FC } from 'react'
import { AbsoluteFill, useCurrentFrame } from 'remotion'

import { resolveTheme } from '../lib/theme'

export const Background: FC<{ theme?: string }> = ({ theme }) => {
  const frame = useCurrentFrame()
  const palette = resolveTheme(theme)
  const drift = Math.sin(frame / 80) * 6

  return (
    <AbsoluteFill style={{ background: palette.background, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          left: `calc(8% + ${drift}px)`,
          top: -220,
          borderRadius: '50%',
          background: palette.backgroundGlow,
          filter: 'blur(40px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          right: '-18%',
          bottom: '-20%',
          borderRadius: '50%',
          background: palette.accentSoft,
          filter: 'blur(60px)',
        }}
      />
    </AbsoluteFill>
  )
}
