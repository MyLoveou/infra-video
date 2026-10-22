import type { FC } from 'react'
import {
  AbsoluteFill,
  Img,
  Series,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'

import { itemDurationFrames } from '../../lib/duration'
import { formatCompactCount, text } from '../../lib/format'
import { resolveTheme } from '../../lib/theme'
import type { TemplateProps } from '../../lib/types'
import { defineTemplate } from '../defineTemplate'
import { novelItemSchema, type NovelItem } from '../novel-recommendation/schema'

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const

const WideSlide: FC<{
  item: NovelItem
  options: TemplateProps['options']
  index: number
  total: number
  duration: number
}> = ({ item, options, index, total, duration }) => {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()
  const theme = resolveTheme(options.theme)

  const coverH = height * 0.66
  const coverW = coverH * 0.75
  const coverX = width * 0.065
  const coverY = (height - coverH) / 2

  const textX = width * 0.36
  const textW = width * 0.56

  const coverIn = spring({ frame, fps, config: { damping: 18, stiffness: 90 } })
  const coverScale = interpolate(coverIn, [0, 1], [0.86, 1])
  const coverOpacity = interpolate(coverIn, [0, 1], [0, 1])
  const coverShift = interpolate(coverIn, [0, 1], [-90, 0])
  const kenBurns = interpolate(frame, [0, duration], [1, 1.05], CLAMP)

  const titleIn = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 20, stiffness: 100 } })
  const metaIn = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 20, stiffness: 100 } })
  const descIn = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 20, stiffness: 100 } })
  const lineIn = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 24, stiffness: 70 } })

  const author = text(item.data?.author)
  const platform = text(item.data?.platform)
  const wordCount = formatCompactCount(item.data?.word_count)
  const status = text(item.data?.status)
  const metaParts = [author, platform, wordCount ? `${wordCount}字` : '', status].filter(Boolean)

  const fsTitle = height * 0.062
  const fsMeta = height * 0.026
  const fsDesc = height * 0.023
  const fsTag = height * 0.019
  const tagPadX = height * 0.013
  const tagPadY = height * 0.006
  const gap = height * 0.014

  const progress = Math.min(1, (index + Math.min(1, frame / Math.max(1, duration - 1))) / Math.max(1, total))

  return (
    <AbsoluteFill
      style={{
        fontFamily:
          "ui-sans-serif, system-ui, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
        background: theme.background,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: width * 0.6,
          height: width * 0.6,
          left: width * 0.02 + Math.sin(frame / 90) * 20,
          top: -height * 0.25,
          borderRadius: '50%',
          background: theme.backgroundGlow,
          filter: `blur(${height * 0.05}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: width * 0.45,
          height: width * 0.45,
          right: -width * 0.12,
          bottom: -height * 0.2,
          borderRadius: '50%',
          background: theme.accentSoft,
          filter: `blur(${height * 0.07}px)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: coverX,
          top: coverY,
          width: coverW,
          height: coverH,
          borderRadius: height * 0.016,
          overflow: 'hidden',
          border: `1px solid ${theme.border}`,
          background: theme.card,
          boxShadow: `0 ${height * 0.02}px ${height * 0.06}px rgba(0,0,0,0.5)`,
          opacity: coverOpacity,
          transform: `translateX(${coverShift}px) scale(${coverScale * kenBurns})`,
        }}
      >
        {item.cover ? (
          <Img src={item.cover} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.accent,
              fontSize: height * 0.18,
              fontWeight: 800,
            }}
          >
            {item.title.slice(0, 1)}
          </div>
        )}
      </div>

      <div
        style={{
          position: 'absolute',
          left: textX - width * 0.028,
          top: height * 0.25,
          width: Math.max(3, height * 0.0025),
          height: height * 0.5,
          background: theme.accent,
          opacity: 0.75,
          transformOrigin: 'top',
          transform: `scaleY(${lineIn})`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: textX,
          top: height * 0.25,
          width: textW,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <h1
          style={{
            margin: 0,
            color: theme.foreground,
            fontSize: fsTitle,
            lineHeight: 1.08,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            opacity: titleIn,
            transform: `translateY(${(1 - titleIn) * height * 0.03}px)`,
          }}
        >
          {item.title}
        </h1>

        {metaParts.length > 0 ? (
          <p
            style={{
              margin: `${height * 0.02}px 0 0`,
              color: theme.muted,
              fontSize: fsMeta,
              fontWeight: 500,
              opacity: metaIn,
              transform: `translateY(${(1 - metaIn) * height * 0.02}px)`,
            }}
          >
            {metaParts.join('  ·  ')}
          </p>
        ) : null}

        {item.description ? (
          <p
            style={{
              margin: `${height * 0.016}px 0 0`,
              color: theme.muted,
              fontSize: fsDesc,
              lineHeight: 1.52,
              display: '-webkit-box',
              WebkitLineClamp: 5,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              opacity: descIn,
              transform: `translateY(${(1 - descIn) * height * 0.02}px)`,
            }}
          >
            {item.description}
          </p>
        ) : null}

        {(item.tags ?? []).length > 0 ? (
          <div style={{ display: 'flex', gap, flexWrap: 'wrap', marginTop: height * 0.03, opacity: descIn }}>
            {(item.tags ?? []).map((tag, i) => {
              const t = spring({
                frame: Math.max(0, frame - 26 - i * 4),
                fps,
                config: { damping: 16, stiffness: 140 },
              })
              return (
                <span
                  key={tag}
                  style={{
                    padding: `${tagPadY}px ${tagPadX}px`,
                    borderRadius: 999,
                    border: `1px solid ${theme.border}`,
                    background: theme.accentSoft,
                    color: theme.accent,
                    fontSize: fsTag,
                    fontWeight: 600,
                    opacity: t,
                    transform: `translateY(${(1 - t) * height * 0.012}px) scale(${0.9 + t * 0.1})`,
                  }}
                >
                  {tag}
                </span>
              )
            })}
          </div>
        ) : null}
      </div>

      <div
        style={{
          position: 'absolute',
          left: width * 0.065,
          right: width * 0.065,
          bottom: height * 0.05,
          display: 'flex',
          alignItems: 'center',
          gap,
        }}
      >
        <div
          style={{
            flex: 1,
            height: Math.max(4, height * 0.0035),
            borderRadius: 999,
            background: theme.border,
            overflow: 'hidden',
          }}
        >
          <div style={{ width: `${progress * 100}%`, height: '100%', background: theme.accent }} />
        </div>
        <span style={{ color: theme.muted, fontSize: height * 0.016, fontVariantNumeric: 'tabular-nums' }}>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </AbsoluteFill>
  )
}

export const NovelRecommendationWide: FC<TemplateProps<NovelItem>> = ({ items, options }) => {
  const duration = itemDurationFrames(options)
  return (
    <Series>
      {items.map((item, index) => (
        <Series.Sequence key={item.id} durationInFrames={duration}>
          <WideSlide item={item} options={options} index={index} total={items.length} duration={duration} />
        </Series.Sequence>
      ))}
    </Series>
  )
}

export const novelRecommendationWide = defineTemplate<NovelItem>({
  id: 'novel-recommendation-wide',
  itemSchema: novelItemSchema,
  component: NovelRecommendationWide,
  defaultOptions: {
    width: 3840,
    height: 2160,
    fps: 30,
    theme: 'dark',
    durationPerItem: 8,
  },
  sampleItems: [
    {
      id: 'wide-1',
      title: '提督攻略手册',
      description:
        '舰r同人攻略提督须知:第一条，多打直球，爱要大声说出来，港区那么多舰娘，你不说，提督怎么知道你的感情呢？',
      tags: ['完结', '同人'],
      data: {
        author: '落羽逍遥',
        platform: '刺猬猫',
        word_count: 1_638_809,
        status: '完结',
      },
    },
  ],
  getItemDuration: (_item, options) => itemDurationFrames(options),
})
