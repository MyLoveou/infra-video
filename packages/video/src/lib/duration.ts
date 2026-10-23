import type { AnyTemplate, BaseItem, TemplateProps, VideoOptions } from './types'

export function secondsToFrames(seconds: number, fps: number): number {
  return Math.max(1, Math.round(seconds * fps))
}

export function itemDurationFrames(options: VideoOptions): number {
  return secondsToFrames(options.durationPerItem ?? 6, options.fps)
}

export function calculateMetadata(
  template: AnyTemplate,
  props: TemplateProps,
): { durationInFrames: number; fps: number; width: number; height: number } {
  const options = { ...template.defaultOptions, ...props.options }
  const items = (props.items as BaseItem[]).map((item) => template.itemSchema.parse(item))
  const total = items.reduce(
    (sum, item) => sum + template.getItemDuration(item, options),
    0,
  )
  return {
    durationInFrames: Math.max(1, total),
    fps: options.fps,
    width: options.width,
    height: options.height,
  }
}
