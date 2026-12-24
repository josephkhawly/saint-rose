import type { Metadata } from 'next'

import config from '@payload-config'
import { getPayload } from 'payload'
import { permanentRedirect } from 'next/navigation'

import { generatePageMetadata, PageBySlug } from '../pageBySlug'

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
  params: Promise<{
    slug: string
  }>
}

export default async function Page({ params }: Args) {
  const { slug } = await params
  if (slug === 'home') {
    permanentRedirect('/')
  }

  return <PageBySlug slug={slug} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  if (slug === 'home') {
    permanentRedirect('/')
  }

  return generatePageMetadata(slug)
}
