import type { Project } from '@/lib/projects'

/** Canonical identities shared by cell content and formation geometry. */
export const honeycombCellIds = [
  'logo',
  'recipes',
  'page',
  'other',
  'intro',
  'garden',
  'socials',
  'now',
  'thesis',
] as const

export type HoneycombCellId = (typeof honeycombCellIds)[number]

/** Element id of the "other projects" cell; its drawer returns focus here. */
export const OTHER_PROJECTS_TRIGGER_ID = 'other-projects'

/** User-facing project-kind copy shared by cells and drawers. */
export const projectKindLabel: Record<Project['kind'], string> = {
  product: 'product',
  oss: 'open source',
  personal: 'personal',
}
