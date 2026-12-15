import { seoPlugin } from '@payloadcms/plugin-seo'
import { Plugin } from 'payload'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'

import { BlogPost, Page } from '@/payload-types'
import { getServerSideURL } from '@/utils/getURL'

const generateTitle: GenerateTitle<BlogPost | Page> = ({ doc }) => {
  return doc?.title ? `${doc.title} | Saint Rose` : 'Saint Rose'
}

const generateURL: GenerateURL<BlogPost | Page> = ({ collectionSlug, doc }) => {
  const url = getServerSideURL()

  if (!doc?.slug) return url

  if (collectionSlug === 'blog-posts') {
    return `${url}/blog/${doc.slug}`
  }

  if (doc.slug === 'home') {
    return url
  }

  return `${url}/${doc.slug}`
}

export const plugins: Plugin[] = [
  seoPlugin({
    generateTitle,
    generateURL,
  }),
]
