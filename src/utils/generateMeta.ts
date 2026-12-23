import type { Metadata } from 'next'

import type { Page } from '../payload-types'

const siteTitle = 'Saint Rose'
const titleSuffix = ` | ${siteTitle}`

export const generateMeta = (args: { doc: Partial<Page> | null }): Metadata => {
  const { doc } = args

  const rawTitle = doc?.meta?.title || doc?.title
  let title = siteTitle
  if (rawTitle) {
    title = rawTitle.endsWith(titleSuffix) ? rawTitle : `${rawTitle}${titleSuffix}`
  }

  return {
    description: doc?.meta?.description,
    title,
  }
}
