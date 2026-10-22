# infra/video —— 数据驱动视频生成

独立于 Python infra 服务的 Remotion 子项目：**读 JSON → 渲染 MP4**。不进入 FastAPI 进程，不改变 infra 的采集定位。

## 定位

- `infra/`：采集、资源池、平台适配、HTTP API
- `infra/video/`：视频模板、数据契约、渲染 CLI
- 两者只共享 JSON 契约，不共享运行时

## 目录

```
video/
├─ remotion.config.ts
├─ scripts/render.mjs          # 通用 CLI
└─ src/
   ├─ index.ts                 # Remotion 入口
   ├─ Root.tsx                 # 遍历模板注册表
   ├─ templates/
   │  ├─ registry.ts           # 模板注册表
   │  ├─ novel-recommendation/ # 小说推荐（封面 + 文字 + 动画）
   │  └─ product-showcase/     # 商品展示
   ├─ components/              # Background / CoverImage / TagList / ProgressBar
   ├─ lib/                     # types / schema / theme / motion / duration / format
   └─ data/                    # 示例 JSON
```

## 数据契约

通用 Job：

```json
{
  "template": "novel-recommendation",
  "options": {
    "width": 1080,
    "height": 1920,
    "fps": 30,
    "theme": "dark",
    "durationPerItem": 6
  },
  "items": [
    {
      "id": "novel-1",
      "title": "书名",
      "cover": "https://...",
      "description": "简介",
      "tags": ["标签"],
      "data": {
        "author": "作者",
        "platform": "fanqie",
        "word_count": 3200000
      }
    }
  ]
}
```

- 公共字段：`id / title / subtitle / cover / description / tags`
- 领域字段统一放 `data`，避免污染公共字段
- 不同模板通过自己的 `schema.ts` 校验 `data`
- `durationPerItem` 单位为秒

## 渲染

```bash
cd video
pnpm install
# 如提示 ignored build scripts（esbuild），执行一次：
# pnpm approve-builds --all

# 整片（默认）
pnpm render --data src/data/novels.example.json --out out

# 每条内容一个片段
pnpm render --data src/data/novels.example.json --out out --per-item

# 商品模板
pnpm render --data src/data/products.example.json --out out

# 覆盖参数
pnpm render \
  --data src/data/novels.example.json \
  --out out \
  --theme light \
  --width 1080 \
  --height 1920 \
  --fps 30
```

输出：

```
out/
├─ novel-recommendation/
│  ├─ reel.mp4          # 整片
│  └─ <item-id>.mp4     # --per-item 时
└─ product-showcase/
   └─ reel.mp4
```

首次渲染 Remotion 可能需要下载 Chrome Headless Shell；如失败，执行：

```bash
npx remotion browser ensure
```

## 代码模式

模板模式是封装，不代表 Remotion 只能读 JSON。需要完全用代码组织镜头、动画、转场时，使用独立的 Remotion entry：

```bash
pnpm render \
  --entry src/custom/code-example/entry.tsx \
  --composition code-example \
  --props src/custom/code-example/props.example.json \
  --out out/code-example.mp4
```

- `--entry`：任意 Remotion 入口（必须调用 `registerRoot`）
- `--composition`：该入口里的 Composition id
- `--props`：传给 Composition 的任意 JSON props
- `--out`：`.mp4` 文件，或目录（自动生成 `<composition>.mp4`）

示例 `src/custom/code-example/` 不经过模板注册表，三个镜头由 `Sequence` + `spring` 直接写在 TSX 里。可以把它复制到外部项目，CLI 一样能渲染。

## 新增视频类型

1. 新建 `src/templates/<type>/schema.ts`，定义 `data` 字段
2. 新建 `src/templates/<type>/index.tsx`，组合 `components/` 里的通用视觉组件
3. 在 `src/templates/registry.ts` 注册
4. 在 `src/data/` 添加示例 JSON

CLI、Root、infra 服务都不需要改。

## 开发

```bash
pnpm dev            # Remotion Studio
pnpm compositions   # 列出已注册 composition
pnpm typecheck
```

## 后续可扩展

- 转场：`transitionFrames` 已在 options 中预留
- BGM：`backgroundMusic` 已在 options 中预留
- 横屏 / 方形：直接覆盖 `width` / `height`
- 新场景：文章摘要、视频盘点、榜单、对比图、CTA 等
- 与 infra 对接：把 `infra.platforms.normalize` 的输出映射成 `BaseItem` 即可
