import type { ComponentType } from 'react'
import type { ZodType } from 'zod'

/**
 * 所有视频模板共享的基础条目。
 *
 * 领域字段统一放在 `data`，避免公共字段被某个视频类型污染。
 */
export interface BaseItem {
  id: string
  title: string
  subtitle?: string
  cover?: string
  description?: string
  tags?: string[]
  data?: Record<string, unknown>
}

export interface VideoOptions {
  width: number
  height: number
  fps: number
  theme?: string
  /** 单条内容展示时长，单位秒 */
  durationPerItem?: number
  /** 条目之间预留的转场帧数，当前模板默认不做转场 */
  transitionFrames?: number
  backgroundMusic?: string
}

export interface TemplateProps<TItem extends BaseItem = BaseItem> {
  items: TItem[]
  options: VideoOptions
}

export interface TemplateDefinition<TItem extends BaseItem = BaseItem> {
  id: string
  itemSchema: ZodType<TItem>
  component: ComponentType<TemplateProps<TItem>>
  defaultOptions: VideoOptions
  sampleItems: TItem[]
  getItemDuration: (item: TItem, options: VideoOptions) => number
}

/** 注册表内部使用：各模板条目类型不同，统一在这里做类型擦除。 */
export type AnyTemplate = TemplateDefinition<any>

export interface VideoJob {
  template: string
  options?: Partial<VideoOptions>
  items: BaseItem[]
}
