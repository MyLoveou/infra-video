import type { FC, ReactNode } from 'react'
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'

export interface CodeExampleProps {
  title: string
  subtitle?: string
  accent?: string
}

const Fade: FC<{ children: ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const enter = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 200 } })
  return (
    <div
      style={{
        opacity: enter,
        transform: `translateY(${(1 - enter) * 30}px)`,
      }}
    >
      {children}
    </div>
  )
}

/**
 * 这个 Composition 不读模板 JSON，完全由代码组织三个镜头。
 * 用于演示 `--entry / --composition / --props` 代码模式。
 */
export const CodeExample: FC<CodeExampleProps> = ({
  title,
  subtitle = '',
  accent = '#f472b6',
}) => {
  const frame = useCurrentFrame()

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 30%, ${accent}33, #080b12 60%)`,
        color: '#f8fafc',
        fontFamily:
          "ui-sans-serif, system-ui, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
      }}
    >
      <Sequence from={0} durationInFrames={50}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          <Fade>
            <h1 style={{ fontSize: 84, margin: 0, textAlign: 'center' }}>{title}</h1>
          </Fade>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={50} durationInFrames={50}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          <Fade>
            <p style={{ fontSize: 40, margin: 0, color: accent, textAlign: 'center' }}>
              {subtitle}
            </p>
          </Fade>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={100} durationInFrames={50}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          <Fade>
            <div
              style={{
                padding: '22px 40px',
                borderRadius: 999,
                border: `2px solid ${accent}`,
                color: accent,
                fontSize: 34,
                fontWeight: 700,
              }}
            >
              由 TSX 代码组织镜头
            </div>
          </Fade>
        </AbsoluteFill>
      </Sequence>

      <div
        style={{
          position: 'absolute',
          left: 80,
          right: 80,
          bottom: 80,
          height: 6,
          borderRadius: 999,
          background: '#ffffff22',
        }}
      >
        <div
          style={{
            width: `${interpolate(frame, [0, 149], [0, 100])}%`,
            height: '100%',
            borderRadius: 999,
            background: accent,
          }}
        />
      </div>
    </AbsoluteFill>
  )
}
