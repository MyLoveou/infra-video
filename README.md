# infra/video

Remotion workspace with a reusable `@infra/video` package and a reference render app.

## Workspace

```
video/
├─ packages/video/       @infra/video: templates, components, schemas, themes
├─ src/                  reference app: registerRoot, data, custom code mode
├─ scripts/render.mjs    batch render CLI
└─ SKILLS.md             official and optional Remotion skills
```

## Install

```bash
cd video
pnpm install
```

The workspace builds `@infra/video` during install.

## Use the package elsewhere

```bash
pnpm add @infra/video remotion react react-dom
```

```tsx
import { registerRoot } from 'remotion'
import { VideoRoot } from '@infra/video'

registerRoot(VideoRoot)
```

Or use the exported template registry and components directly.

## Render

```bash
pnpm render --data src/data/novels.example.json --out out
pnpm render --data src/data/products.example.json --out out
pnpm render --data src/data/novels.example.json --out out --per-item
```

Code mode:

```bash
pnpm render --entry src/custom/code-example/entry.tsx --composition MyVideo --props src/custom/code-example/props.example.json
```

## Skills

```bash
pnpm skills
# or
npx skills add remotion-dev/skills
```

See [SKILLS.md](SKILLS.md) for the official skill list, optional third-party motion skills, and bundled theme presets.
