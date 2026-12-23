import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath } from 'next/cache'

import type { BlogPost } from '@/payload-types'

export const revalidatePost: CollectionAfterChangeHook<BlogPost> = ({
  doc,
  previousDoc,
  req: { payload },
}) => {
  if (doc._status === 'published') {
    const path = `/blog/${doc.slug}`

    payload.logger.info(`Revalidating post at path: ${path}`)

    revalidatePath(path)
    revalidatePath('/blog')
    revalidatePath('/sitemap.xml')
  }

  if (previousDoc?._status === 'published' && doc._status !== 'published') {
    const oldPath = `/blog/${previousDoc.slug}`

    payload.logger.info(`Revalidating old post at path: ${oldPath}`)

    revalidatePath(oldPath)
    revalidatePath('/blog')
    revalidatePath('/sitemap.xml')
  }

  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<BlogPost> = ({ doc }) => {
  const path = `/blog/${doc?.slug}`

  revalidatePath(path)
  revalidatePath('/blog')
  revalidatePath('/sitemap.xml')

  return doc
}
