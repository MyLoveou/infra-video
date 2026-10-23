# Remotion skills and visual directions

## Official skills

Install the official Remotion skills in the video workspace:

```bash
cd video
pnpm skills
# or
npx skills add remotion-dev/skills
```

Restore from the committed lock file:

```bash
npx skills experimental_install
```

The official bundle provides:

- `remotion-best-practices`
- `remotion-create`
- `remotion-markup`
- `remotion-studio`
- `remotion-render`
- `remotion-captions`
- `remotion-multimedia`
- `remotion-maps`
- `remotion-saas`
- `remotion-interactivity`
- `remotion-docs`
- `remotion-upgrade`

Source: <https://github.com/remotion-dev/skills>

For image/video metadata work, use the `remotion-multimedia` skill together with `infra.metadata`.

## Optional style and motion skills

These are third-party references. Review their licenses and keep them out of runtime dependencies.

- `npx skills add iart-ai/motion-skills`
  - 50 motion-graphics and animation skills.
  - Source: <https://github.com/iart-ai/motion-skills>
- `npx skills add wshuyi/remotion-video-skill`
  - Remotion video creation workflow for coding agents.
  - Source: <https://github.com/wshuyi/remotion-video-skill>

## Bundled visual directions

`@infra/video` includes named theme presets:

- `dark` - default blue night
- `light` - clean light editorial
- `cinematic` - charcoal and amber
- `editorial` - paper, ink, and red
- `neon` - purple and cyan

Use them through `VideoOptions.theme`:

```json
{
  "template": "novel-recommendation",
  "options": {
    "theme": "cinematic"
  }
}
```

The package also exports `THEME_NAMES`, `resolveTheme`, and the shared motion/format helpers.
