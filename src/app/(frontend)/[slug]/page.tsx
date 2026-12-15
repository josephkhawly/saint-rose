import type { Metadata } from 'next'

import config from '@payload-config'
import * as Sentry from '@sentry/nextjs'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import { draftMode } from 'next/headers'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { queryPageBySlug } from '@/lib/helpers'
import { IntroText } from '@/components/IntroText'
import { generateMeta } from '@/utils/generateMeta'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  const payload = await getPayload({ config })
  const pages = await payload.find({
    collection: 'pages',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = pages.docs
    ?.filter((doc) => {
      return doc.slug !== 'home'
    })
    .map(({ slug }) => {
      return { slug }
    })

  return params
}

type Args = {
  params?: Promise<{
    slug?: string
  }>
}

export default async function Page({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  Sentry.setTag('draftMode', draft)
  const { slug: requestedSlug } = (await params) ?? {}
  if (requestedSlug === 'home') {
    return notFound()
  }
  const slug = requestedSlug ?? 'home'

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

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug: requestedSlug } = (await params) ?? {}
  if (requestedSlug === 'home') {
    return notFound()
  }
  const slug = requestedSlug ?? 'home'
  const page = await queryPageBySlug({
    slug,
  })

  if (!page) {
    return notFound()
  }

  return generateMeta({ doc: page })
}
