# @infra/video

Reusable Remotion templates, components, schemas, and video root for second-party projects.

## Install

```bash
pnpm add @infra/video remotion react react-dom
```

## Use

```tsx
import { registerRoot } from 'remotion'
import { VideoRoot } from '@infra/video'

registerRoot(VideoRoot)
```

Or compose with the exported templates:

```tsx
import { Composition } from 'remotion'
import { templates } from '@infra/video'

export const Root = () => (
  <>
    {templates.map((template) => (
      <Composition
        key={template.id}
        id={template.id}
        component={template.component}
        durationInFrames={1}
        fps={template.defaultOptions.fps}
        width={template.defaultOptions.width}
        height={template.defaultOptions.height}
        defaultProps={{
          items: template.sampleItems,
          options: template.defaultOptions,
        }}
      />
    ))}
  </>
)
```

## Included

- `novel-recommendation`
- `novel-recommendation-wide`
- `product-showcase`
- `Background`, `CoverImage`, `ProgressBar`, `TagList`
- Zod item schemas and shared video types
- theme and motion helpers

## Agent skills

Install the official Remotion skills in the consuming app:

```bash
npx skills add remotion-dev/skills
```

Optional style/motion references:

```bash
npx skills add iart-ai/motion-skills
npx skills add wshuyi/remotion-video-skill
```

Review third-party skill licenses before committing them to a project.
