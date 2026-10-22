import type { FC } from 'react'
import { useCurrentFrame, useVideoConfig } from 'remotion'

import type { Theme } from '../lib/theme'

export interface ProgressBarProps {
  index: number
  total: number
  theme: Theme
  durationInFrames?: number
}

export const ProgressBar: FC<ProgressBarProps> = ({
  index,
  total,
  theme,
  durationInFrames,
}) => {
  const frame = useCurrentFrame()
  const { durationInFrames: compositionDuration } = useVideoConfig()
  const itemDuration = durationInFrames ?? compositionDuration
  const within = Math.min(1, frame / Math.max(1, itemDuration - 1))
  const progress = Math.min(1, (index + within) / Math.max(1, total))

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div
        style={{
          flex: 1,
          height: 6,
          borderRadius: 999,
          background: theme.border,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: '100%',
            background: theme.accent,
          }}
        />
      </div>
      <span style={{ color: theme.muted, fontSize: 24, fontVariantNumeric: 'tabular-nums' }}>
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  )
}
