import type { FC } from 'react'
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

import type { Theme } from '../lib/theme'

export interface CoverImageProps {
  src?: string
  title: string
  theme: Theme
  width?: number
  height?: number
  delay?: number
}

export const CoverImage: FC<CoverImageProps> = ({
  src,
  title,
  theme,
  width = 640,
  height = 860,
  delay = 0,
}) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 200, stiffness: 80 },
  })
  const scale = interpolate(enter, [0, 1], [0.92, 1])
  const opacity = interpolate(enter, [0, 1], [0, 1])

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 36,
        overflow: 'hidden',
        border: `1px solid ${theme.border}`,
        background: theme.card,
        boxShadow: '0 40px 100px rgba(0, 0, 0, 0.45)',
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {src ? (
        <Img
          src={src}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: theme.accent,
            fontSize: 180,
            fontWeight: 800,
          }}
        >
          {title.slice(0, 1)}
        </div>
      )}
    </div>
  )
}
