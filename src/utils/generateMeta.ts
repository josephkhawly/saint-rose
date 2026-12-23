import type { Metadata } from 'next'

import type { Page } from '../payload-types'

export const generateMeta = (args: { doc: Partial<Page> | null }): Metadata => {
  const { doc } = args

  const title = doc?.meta?.title || (doc?.title ? `${doc.title} | Saint Rose` : 'Saint Rose')

  return {
    description: doc?.meta?.description,
    title,
  }
}
