import type { AnyTemplate } from '../lib/types'
import { novelRecommendation } from './novel-recommendation'
import { novelRecommendationWide } from './novel-recommendation-wide'
import { productShowcase } from './product-showcase'

export const templates: AnyTemplate[] = [
  novelRecommendation,
  novelRecommendationWide,
  productShowcase,
]

export function getTemplate(id: string): AnyTemplate {
  const template = templates.find((item) => item.id === id)
  if (!template) {
    const available = templates.map((item) => item.id).join(', ')
    throw new Error(`Unknown video template: ${id}. Available: ${available}`)
  }
  return template
}
