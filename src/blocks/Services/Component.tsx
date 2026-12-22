import { getServices } from '@/lib/helpers'
import type { ServiceMenu, ServicesBlock } from '@/payload-types'

interface ServiceTableProps {
  title: string
  services: ServiceMenu['services']
}

function ServiceTableTwoColumn({
  title,
  services,
}: ServiceTableProps) {
  return (
    <section className={`px-4 py-12 md:px-8`}>
      <div className='mx-auto '>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-0'>
          <div className='md:col-span-5 mb-12 md:mb-0'>
            <div className="sticky top-40">
              <h2 className='text-3xl tracking-wide md:text-4xl uppercase mb-8'>{title}</h2>
            </div>
          </div>

          <div className='md:col-start-7 md:col-span-6 space-y-12'>
            {services.map(({ title, description, price, hourly }) => (
              <div
                key={title}
                className="group py-6 border-b border-b-deep-rose/50 flex justify-between items-baseline transition-colors duration-500"
              >
                <div>
                  <h3 className="font-body text-lg uppercase text-black">{title}</h3>
                  <p className="font-body text-md text-black/70 mt-2">{description || ''}</p>
                </div>
                <span className="font-headline text-2xl">{price}{hourly && '/hr'}+</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

type LinkedMenu = NonNullable<ServicesBlock['linkedMenus']>[number]

function LinkedMenuSection({ category, description, file, linkLabel, title }: LinkedMenu) {
  const media = file && typeof file !== 'number' ? file : null

  if (!media?.url) return null

  return (
    <section className='px-4 py-12 md:px-8'>
      <div className='mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-0'>
          <div className='md:col-span-5 mb-12 md:mb-0'>
            <div className='sticky top-40'>
              <h2 className='text-3xl tracking-wide md:text-4xl uppercase mb-8'>{category}</h2>
            </div>
          </div>

          <div className='md:col-start-7 md:col-span-6 space-y-12'>
            <a
              href={media.url}
              target='_blank'
              rel='noreferrer'
              className='group py-6 border-b border-b-deep-rose/50 flex justify-between items-baseline gap-6 transition-colors duration-300 hover:border-b-deep-rose'
            >
              <div>
                <h3 className='font-body text-lg uppercase text-black group-hover:text-rose transition-colors duration-300'>
                  {title}
                </h3>
                {description && (
                  <p className='font-body text-md text-black/70 mt-2 whitespace-break-spaces'>
                    {description}
                  </p>
                )}
              </div>
              <span className='shrink-0 whitespace-nowrap small-caps text-sm font-marist tracking-wide text-black group-hover:text-rose transition-colors duration-300'>
                {linkLabel || 'View Menu'} ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

type ServiceGridProps = Pick<ServicesBlock, 'disclaimer' | 'linkedMenus'>

export async function ServiceGrid({ disclaimer, linkedMenus }: ServiceGridProps) {
  const services = await getServices()

  return (
    <>
      {disclaimer && (
        <p className="px-4 pt-12 md:px-8 font-body text-md text-black/70 italic">
          {disclaimer}
        </p>
      )}
      {services.map(({ title, services }) => (
        <ServiceTableTwoColumn key={title} title={title} services={services} />
      ))}
      {linkedMenus?.map((menu) => (
        <LinkedMenuSection key={menu.id ?? `${menu.category}:${menu.title}`} {...menu} />
      ))}
    </>
  )
}
