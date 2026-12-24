import { generatePageMetadata, PageBySlug } from './pageBySlug'

export function generateMetadata() {
  return generatePageMetadata('home')
}

export default function HomePage() {
  return <PageBySlug slug='home' />
}
