import type { FC } from 'react'
import { AbsoluteFill, Series } from 'remotion'

import { Background } from '../../components/Background'
import { CoverImage } from '../../components/CoverImage'
import { ProgressBar } from '../../components/ProgressBar'
import { TagList } from '../../components/TagList'
import { itemDurationFrames } from '../../lib/duration'
import { formatPrice, text } from '../../lib/format'
import { useEnter } from '../../lib/motion'
import { resolveTheme } from '../../lib/theme'
import type { TemplateProps } from '../../lib/types'
import { defineTemplate } from '../defineTemplate'
import { productItemSchema, type ProductItem } from './schema'

const ProductSlide: FC<{
  item: ProductItem
  options: TemplateProps['options']
  index: number
  total: number
  duration: number
}> = ({ item, options, index, total, duration }) => {
  const theme = resolveTheme(options.theme)
  const title = useEnter(10, 48)
  const price = useEnter(18, 36)
  const meta = useEnter(26, 32)
  const tags = useEnter(30, 32)

  const seller = text(item.data?.seller)
  const stock = text(item.data?.stock)
  const originalPrice = item.data?.original_price
  const currency = text(item.data?.currency) || '¥'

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
          width={680}
          height={680}
          delay={0}
        />

        <h1
          style={{
            margin: '44px 0 0',
            maxWidth: 920,
            textAlign: 'center',
            color: theme.foreground,
            fontSize: 68,
            lineHeight: 1.16,
            fontWeight: 800,
            ...title,
          }}
        >
          {item.title}
        </h1>

        {item.data?.price !== undefined ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 18,
              marginTop: 26,
              ...price,
            }}
          >
            <span style={{ color: theme.accent, fontSize: 84, fontWeight: 800 }}>
              {formatPrice(item.data.price, currency)}
            </span>
            {originalPrice !== undefined ? (
              <span
                style={{
                  color: theme.muted,
                  fontSize: 32,
                  textDecoration: 'line-through',
                }}
              >
                {formatPrice(originalPrice, currency)}
              </span>
            ) : null}
          </div>
        ) : null}

        {seller || stock ? (
          <p
            style={{
              margin: '22px 0 0',
              color: theme.muted,
              fontSize: 30,
              fontWeight: 500,
              ...meta,
            }}
          >
            {[seller, stock ? `库存 ${stock}` : ''].filter(Boolean).join('  ·  ')}
          </p>
        ) : null}

        {item.description ? (
          <p
            style={{
              margin: '24px 0 0',
              maxWidth: 860,
              textAlign: 'center',
              color: theme.muted,
              fontSize: 30,
              lineHeight: 1.5,
              ...meta,
            }}
          >
            {item.description}
          </p>
        ) : null}

        <div style={{ marginTop: 28, ...tags }}>
          <TagList tags={item.tags ?? []} theme={theme} delay={30} />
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

export const ProductShowcase: FC<TemplateProps<ProductItem>> = ({ items, options }) => {
  const duration = itemDurationFrames(options)
  return (
    <Series>
      {items.map((item, index) => (
        <Series.Sequence key={item.id} durationInFrames={duration}>
          <ProductSlide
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

export const productShowcase = defineTemplate<ProductItem>({
  id: 'product-showcase',
  itemSchema: productItemSchema,
  component: ProductShowcase,
  defaultOptions: {
    width: 1080,
    height: 1920,
    fps: 30,
    theme: 'dark',
    durationPerItem: 5,
  },
  sampleItems: [
    {
      id: 'product-1',
      title: '示例商品',
      description: '这是一段商品卖点描述，用于演示价格、店铺与标签布局。',
      tags: ['数码', '热卖'],
      data: {
        price: 199,
        original_price: 299,
        currency: '¥',
        seller: '示例店铺',
        stock: 12,
      },
    },
  ],
  getItemDuration: (_item, options) => itemDurationFrames(options),
})
