import type { FC } from 'react'
import { spring, useCurrentFrame, useVideoConfig } from 'remotion'

import type { Theme } from '../lib/theme'

export interface TagListProps {
  tags: string[]
  theme: Theme
  delay?: number
}

export const TagList: FC<TagListProps> = ({ tags, theme, delay = 0 }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  if (tags.length === 0) return null

  return (
    <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
      {tags.map((tag, index) => {
        const enter = spring({
          frame: Math.max(0, frame - delay - index * 4),
          fps,
          config: { damping: 200 },
        })
        return (
          <span
            key={tag}
            style={{
              padding: '10px 20px',
              borderRadius: 999,
              border: `1px solid ${theme.border}`,
              background: theme.accentSoft,
              color: theme.accent,
              fontSize: 28,
              fontWeight: 600,
              opacity: enter,
              transform: `translateY(${(1 - enter) * 16}px)`,
            }}
          >
            {tag}
          </span>
        )
      })}
    </div>
  )
}
