import { spring, useCurrentFrame, useVideoConfig } from 'remotion'

export function useEnter(delay = 0, distance = 40): { opacity: number; transform: string } {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const value = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 200, stiffness: 90 },
  })
  return {
    opacity: value,
    transform: `translateY(${(1 - value) * distance}px)`,
  }
}
