import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidateTag } from 'next/cache'

export const revalidateServices: CollectionAfterChangeHook & CollectionAfterDeleteHook = ({
  doc,
  req: { payload },
}) => {
  payload.logger.info(`Revalidating services`)

  revalidateTag('services', 'max')

  return doc
}
