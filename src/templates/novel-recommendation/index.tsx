import type { FC } from 'react'
import { AbsoluteFill, Series } from 'remotion'

import { Background } from '../../components/Background'
import { CoverImage } from '../../components/CoverImage'
import { ProgressBar } from '../../components/ProgressBar'
import { TagList } from '../../components/TagList'
import { itemDurationFrames } from '../../lib/duration'
import { formatCompactCount, text } from '../../lib/format'
import { useEnter } from '../../lib/motion'
import { resolveTheme } from '../../lib/theme'
import type { TemplateProps } from '../../lib/types'
import { defineTemplate } from '../defineTemplate'
import { novelItemSchema, type NovelItem } from './schema'

const NovelSlide: FC<{
  item: NovelItem
  options: TemplateProps['options']
  index: number
  total: number
  duration: number
}> = ({ item, options, index, total, duration }) => {
  const theme = resolveTheme(options.theme)
  const title = useEnter(10, 48)
  const meta = useEnter(18, 32)
  const description = useEnter(26, 32)
  const tags = useEnter(24, 32)

  const author = text(item.data?.author)
  const platform = text(item.data?.platform)
  const wordCount = formatCompactCount(item.data?.word_count)
  const metaParts = [author, platform, wordCount ? `${wordCount}字` : ''].filter(Boolean)

  return (
    <AbsoluteFill
      style={{
        fontFamily:
          "ui-sans-serif, system-ui, 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif",
      }}
    >
      <Background theme={options.theme} />
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '90px 80px 70px',
        }}
      >
        <CoverImage
          src={item.cover}
          title={item.title}
          theme={theme}
          width={620}
          height={820}
          delay={0}
        />

        <h1
          style={{
            margin: '48px 0 0',
            maxWidth: 900,
            textAlign: 'center',
            color: theme.foreground,
            fontSize: 76,
            lineHeight: 1.12,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            ...title,
          }}
        >
          {item.title}
        </h1>

        {metaParts.length > 0 ? (
          <p
            style={{
              margin: '22px 0 0',
              color: theme.muted,
              fontSize: 30,
              fontWeight: 500,
              ...meta,
            }}
          >
            {metaParts.join('  ·  ')}
          </p>
        ) : null}

        {item.description ? (
          <p
            style={{
              margin: '26px 0 0',
              maxWidth: 860,
              textAlign: 'center',
              color: theme.muted,
              fontSize: 32,
              lineHeight: 1.55,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              ...description,
            }}
          >
            {item.description}
          </p>
        ) : null}

        <div style={{ marginTop: 28, ...tags }}>
          <TagList tags={item.tags ?? []} theme={theme} delay={26} />
        </div>

        <div style={{ position: 'absolute', left: 80, right: 80, bottom: -30 }}>
          <ProgressBar
            index={index}
            total={total}
            theme={theme}
            durationInFrames={duration}
          />
        </div>
      </div>
    </AbsoluteFill>
  )
}

export const NovelRecommendation: FC<TemplateProps<NovelItem>> = ({ items, options }) => {
  const duration = itemDurationFrames(options)
  return (
    <Series>
      {items.map((item, index) => (
        <Series.Sequence key={item.id} durationInFrames={duration}>
          <NovelSlide
            item={item}
            options={options}
            index={index}
            total={items.length}
            duration={duration}
          />
        </Series.Sequence>
      ))}
    </Series>
  )
}

export const novelRecommendation = defineTemplate<NovelItem>({
  id: 'novel-recommendation',
  itemSchema: novelItemSchema,
  component: NovelRecommendation,
  defaultOptions: {
    width: 1080,
    height: 1920,
    fps: 30,
    theme: 'dark',
    durationPerItem: 6,
  },
  sampleItems: [
    {
      id: 'novel-1',
      title: '凡人修仙传',
      description: '一个普通山村少年，凭借坚韧与机缘，一步步踏上修仙之路。',
      tags: ['修仙', '长篇', '完结'],
      data: {
        author: '忘语',
        platform: 'fanqie',
        word_count: 3_200_000,
        status: '完结',
      },
    },
    {
      id: 'novel-2',
      title: '诡秘之主',
      description: '蒸汽与机械的浪潮中，谁能触及非凡？一段关于命运与选择的故事。',
      tags: ['克苏鲁', '奇幻'],
      data: {
        author: '爱潜水的乌贼',
        platform: 'qidian',
        word_count: 4_500_000,
        status: '完结',
      },
    },
  ],
  getItemDuration: (_item, options) => itemDurationFrames(options),
})
