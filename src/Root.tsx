import type { ComponentType, FC } from 'react'
import { Composition } from 'remotion'

import { calculateMetadata } from './lib/duration'
import type { TemplateProps } from './lib/types'
import { templates } from './templates/registry'

export const RemotionRoot: FC = () => {
  return (
    <>
      {templates.map((template) => {
        const sample = template.sampleItems[0]
        return (
          <Composition
            key={template.id}
            id={template.id}
            component={
              template.component as unknown as ComponentType<Record<string, unknown>>
            }
            durationInFrames={
              sample ? template.getItemDuration(sample, template.defaultOptions) : 1
            }
            fps={template.defaultOptions.fps}
            width={template.defaultOptions.width}
            height={template.defaultOptions.height}
            defaultProps={{
              items: template.sampleItems,
              options: template.defaultOptions,
            }}
            calculateMetadata={({ props }) =>
              calculateMetadata(template, props as unknown as TemplateProps)
            }
          />
        )
      })}
    </>
  )
}
