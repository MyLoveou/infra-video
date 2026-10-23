#!/usr/bin/env node
/**
 * 通用视频渲染 CLI。
 *
 * 两种模式：
 * 1. 模板模式：--data job.json [--template id] [--per-item]
 * 2. 代码模式：--entry custom/entry.tsx --composition MyVideo [--props props.json]
 *
 * 模板模式适合批量内容；代码模式直接使用 Remotion 的任意 Composition / props，
 * 不限制视频结构必须由 JSON 描述。
 */
import { bundle } from '@remotion/bundler'
import { renderMedia, selectComposition } from '@remotion/renderer'
import { existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function readArg(name) {
  const index = process.argv.indexOf(`--${name}`)
  if (index === -1) return undefined
  const value = process.argv[index + 1]
  if (!value || value.startsWith('--')) throw new Error(`--${name} 缺少参数`)
  return value
}

function hasFlag(name) {
  return process.argv.includes(`--${name}`)
}

function fail(message) {
  console.error(`\n[render] ${message}\n`)
  process.exit(1)
}

function readJson(path, label) {
  if (!existsSync(path)) fail(`${label}不存在：${path}`)
  try {
    return JSON.parse(readFileSync(path, 'utf8'))
  } catch (error) {
    fail(`${label}不是合法 JSON：${error.message}`)
  }
}

function readJob(path) {
  const job = readJson(path, '数据文件')
  if (!job || typeof job !== 'object') fail('数据文件顶层必须是对象')
  if (!Array.isArray(job.items) || job.items.length === 0) fail('items 必须是非空数组')
  for (const [index, item] of job.items.entries()) {
    if (!item || typeof item !== 'object') fail(`items[${index}] 必须是对象`)
    if (!item.id || typeof item.id !== 'string') fail(`items[${index}].id 必填`)
    if (!item.title || typeof item.title !== 'string') fail(`items[${index}].title 必填`)
  }
  return job
}

function readProps(path) {
  const props = readJson(path, 'props 文件')
  if (!props || typeof props !== 'object' || Array.isArray(props)) {
    fail('props 文件顶层必须是对象')
  }
  return props
}

function withOverrides(base, overrides) {
  const next = { ...base }
  for (const [key, value] of Object.entries(overrides)) {
    if (value !== undefined) next[key] = value
  }
  return next
}

function safeName(value) {
  return String(value).replace(/[^a-zA-Z0-9._-]/g, '_') || 'item'
}

function positiveInteger(value, name) {
  const number = Number(value)
  if (!Number.isInteger(number) || number < 1) fail(`${name} 必须是正整数`)
  return number
}

function positiveNumber(value, name) {
  const number = Number(value)
  if (!Number.isFinite(number) || number <= 0) fail(`${name} 必须是正数`)
  return number
}

function validateOptions(options) {
  for (const key of ['width', 'height', 'fps']) {
    if (options[key] !== undefined) {
      options[key] = positiveInteger(options[key], key)
    }
  }
  if (options.durationPerItem !== undefined) {
    options.durationPerItem = positiveNumber(options.durationPerItem, 'durationPerItem')
  }
  if (options.transitionFrames !== undefined) {
    const frames = Number(options.transitionFrames)
    if (!Number.isInteger(frames) || frames < 0) fail('transitionFrames 必须是非负整数')
    options.transitionFrames = frames
  }
  if (options.theme !== undefined && (typeof options.theme !== 'string' || !options.theme.trim())) {
    fail('theme 必须是非空字符串')
  }
  return options
}

async function renderOne(serveUrl, compositionId, props, output, concurrency) {
  const composition = await selectComposition({
    serveUrl,
    id: compositionId,
    inputProps: props,
  })
  mkdirSync(dirname(output), { recursive: true })
  let last = -1
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    outputLocation: output,
    inputProps: props,
    overwrite: true,
    concurrency,
    onProgress: ({ progress }) => {
      const percent = Math.floor(progress * 10) * 10
      if (percent !== last) {
        last = percent
        process.stdout.write(`  渲染 ${output} ${percent}%\n`)
      }
    },
  })
}

function printHelp() {
  console.log(
    [
      '模板模式：',
      '  node video/scripts/render.mjs --data <job.json> --out <dir> [options]',
      '',
      '代码模式（任意 Remotion Composition / props）：',
      '  node video/scripts/render.mjs --entry <entry.tsx> --composition <id> [--props <props.json>] [--out <file|dir>]',
      '',
      '模板模式选项：',
      '  --template <id>          覆盖 JSON 中的 template',
      '  --per-item               每个 item 渲染一个 mp4（默认整片 reel.mp4）',
      '  --width <px>             覆盖宽度',
      '  --height <px>            覆盖高度',
      '  --fps <n>                覆盖帧率',
      '  --theme <name>           覆盖主题（dark / light）',
      '  --duration-per-item <s>  覆盖单条时长（秒）',
      '',
      '通用选项：',
      '  --out <path>             输出目录或 mp4 文件，默认 out',
      '  --concurrency <n>        Remotion 渲染并发',
    ].join('\n'),
  )
}

async function main() {
  if (hasFlag('help')) {
    printHelp()
    return
  }

  const dataArg = readArg('data')
  const entryArg = readArg('entry')
  const compositionArg = readArg('composition')
  const propsArg = readArg('props')
  const outArg = readArg('out') ?? 'out'
  const concurrency = readArg('concurrency')
    ? positiveInteger(readArg('concurrency'), 'concurrency')
    : undefined
  const codeMode = Boolean(entryArg || compositionArg || propsArg)

  if (codeMode) {
    if (!compositionArg) fail('代码模式必须提供 --composition')
    const entryPoint = entryArg
      ? resolve(process.cwd(), entryArg)
      : join(ROOT, 'src/index.ts')
    const props = propsArg ? readProps(resolve(process.cwd(), propsArg)) : {}
    const output = outArg.toLowerCase().endsWith('.mp4')
      ? resolve(process.cwd(), outArg)
      : join(resolve(process.cwd(), outArg), `${safeName(compositionArg)}.mp4`)

    console.log(`[render] code mode composition=${compositionArg}`)
    console.log(`[render] entry=${entryPoint}`)
    console.log(`[render] bundling`)
    const serveUrl = await bundle({ entryPoint })
    await renderOne(serveUrl, compositionArg, props, output, concurrency)
    console.log(`[render] 完成：${output}`)
    return
  }

  if (!dataArg) fail('模板模式必须提供 --data；或使用 --entry/--composition 进入代码模式')

  const job = readJob(resolve(process.cwd(), dataArg))
  const template = readArg('template') ?? job.template
  if (!template) fail('数据文件缺少 template，或通过 --template 指定')

  const overrides = {
    width: readArg('width') ? Number(readArg('width')) : undefined,
    height: readArg('height') ? Number(readArg('height')) : undefined,
    fps: readArg('fps') ? Number(readArg('fps')) : undefined,
    theme: readArg('theme'),
    durationPerItem: readArg('duration-per-item')
      ? Number(readArg('duration-per-item'))
      : undefined,
  }
  const options = validateOptions(withOverrides(job.options ?? {}, overrides))
  const outRoot = resolve(process.cwd(), outArg)
  const outDir = join(outRoot, template)

  console.log(`[render] template=${template} items=${job.items.length}`)
  console.log(`[render] bundling ${ROOT}`)
  const serveUrl = await bundle({ entryPoint: join(ROOT, 'src/index.ts') })

  if (hasFlag('per-item')) {
    for (const [index, item] of job.items.entries()) {
      const output = join(outDir, `${safeName(item.id)}.mp4`)
      console.log(`[render] (${index + 1}/${job.items.length}) ${item.title} -> ${output}`)
      await renderOne(serveUrl, template, { items: [item], options }, output, concurrency)
    }
    console.log(`[render] 完成：${outDir}`)
    return
  }

  const output = join(outDir, 'reel.mp4')
  console.log(`[render] 整片 -> ${output}`)
  await renderOne(serveUrl, template, { items: job.items, options }, output, concurrency)
  console.log(`[render] 完成：${output}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
