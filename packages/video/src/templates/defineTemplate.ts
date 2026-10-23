import type { BaseItem, TemplateDefinition } from '../lib/types'

/**
 * 代码模板注册辅助函数。
 *
 * 只是保留泛型推断和统一写法，不改变 Remotion 的 Composition 语义。
 */
export function defineTemplate<TItem extends BaseItem>(
  definition: TemplateDefinition<TItem>,
): TemplateDefinition<TItem> {
  return definition
}
