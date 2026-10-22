import type { ComponentType } from 'react'
import { Composition, registerRoot } from 'remotion'

import { CodeExample, type CodeExampleProps } from './Composition'

const defaultProps: CodeExampleProps = {
  title: '代码驱动视频',
  subtitle: '镜头结构、动画、转场都由 TSX 决定',
  accent: '#f472b6',
}

const Root = () => (
  <Composition
    id="code-example"
    component={CodeExample as unknown as ComponentType<Record<string, unknown>>}
    durationInFrames={150}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={defaultProps}
  />
)

registerRoot(Root)
