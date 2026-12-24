import type { Metadata } from 'next'

import * as Sentry from '@sentry/nextjs'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import type { RequiredDataFromCollectionSlug } from 'payload'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { IntroText } from '@/components/IntroText'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { queryPageBySlug } from '@/lib/helpers'
import { generateMeta } from '@/utils/generateMeta'

export async function generatePageMetadata(slug: string): Promise<Metadata> {
  const page = await queryPageBySlug({
    slug,
  })

  if (!page) {
    return notFound()
  }

  return generateMeta({ doc: page })
}

export async function PageBySlug({ slug }: { slug: string }) {
  const { isEnabled: draft } = await draftMode()
  Sentry.setTag('draftMode', draft)

  const page: RequiredDataFromCollectionSlug<'pages'> | null = await queryPageBySlug({
    slug,
  })

  if (!page) {
    return notFound()
  }

  const { layout, title, introText, introImage, imagePosition } = page

  return (
    <article>
      {draft && <LivePreviewListener />}

      {introText && (
        <IntroText
          title={title}
          introText={introText}
          introImage={introImage}
          imagePosition={imagePosition}
        />
      )}

      <RenderBlocks blocks={layout} />
    </article>
  )
}
