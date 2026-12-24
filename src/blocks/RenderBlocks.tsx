import type { Page } from '@/payload-types'
import { Quotes } from '@/blocks/Quotes/Component'
import { RichTextComponent } from './RichText/Component'
import { BannerWithText } from './BannerWithText/Component'
import { ServiceGrid } from './Services/Component'
import { TeamGrid } from './TeamGrid/Component'
import { Gallery } from './Gallery/Component'
import { ImageAndTextColumn } from './ImageAndTextColumn/Component'
import { Intro } from './Intro/Component'
import { Steps } from './Steps/Component'
import { Visit } from './Visit/Component'

const blockComponents = {
  intro: Intro,
  quotes: Quotes,
  richText: RichTextComponent,
  bannerWithText: BannerWithText,
  services: ServiceGrid,
  team: TeamGrid,
  gallery: Gallery,
  imageAndTextColumn: ImageAndTextColumn,
  steps: Steps,
  visit: Visit,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout']
}> = ({ blocks }) => {
  if (blocks.length === 0) return null

  return (
    <>
      {blocks.map((block, index) => {
        const { blockType } = block

        if (blockType && blockType in blockComponents) {
          const Block = blockComponents[
            blockType as keyof typeof blockComponents
          ] as React.ComponentType<Record<string, unknown>>
          const isLcpCandidate = index === 0 && blockType === 'bannerWithText'
          return (
            <Block
              key={block.id}
              {...block}
              {...(isLcpCandidate ? { isLcpCandidate: true } : {})}
            />
          )
        }
        return null
      })}
    </>
  )
}
