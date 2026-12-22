import Link from 'next/link'
import { toRoman } from '@/lib/toRoman'

export function Footer() {
  return (
    <footer className='pt-12 pb-5 lg:pt-11 lg:pb-6.5 w-full px-8'>
      <div className='flex flex-col md:flex-row md:gap-12 justify-between mb-12 md:mb-0'>
        <div className='text-sm'>
          <div className='flex flex-col gap-8'>
            <div>
              <p className='text-sm'>3316 Mount Vernon, Houston</p>
              <p className='text-sm'>
                <a href='tel:3468022183'>346 802 2183</a>
              </p>
              <a href='mailto:info@hairbysaintrose.com' className='lg:mb-5.5'>
                info@hairbysaintrose.com
              </a>
            </div>
            <div className='mb-9 flex gap-4'>
              <Link
                href='/haircare'
                className='text-sm hover:text-rose transition-colors duration-300'
              >
                Haircare
              </Link>
              <Link href='/careers' className='hover:text-rose transition-colors duration-300 text-sm'>
                Careers
              </Link>
            </div>
          </div>
        </div>
        <div className='flex flex-row md:flex-col gap-4 justify-start'>
          <a
            href='https://www.instagram.com/hairbysaintrose/'
            target='_blank'
            rel='noreferrer'
            className='text-sm hover:text-rose transition-colors duration-300'
          >
            Instagram
          </a>
          <a
            href='https://www.facebook.com/hairbysaintrose/'
            target='_blank'
            rel='noreferrer'
            className='text-sm hover:text-rose transition-colors duration-300'
          >
            Facebook
          </a>
        </div>
      </div>
      <div className='text-xs'>
        <span className='mb-2.25 lg:mb-0 lg:mr-10 block lg:inline-block'>
          © {toRoman(new Date().getFullYear())} Saint Rose
        </span>
        <span>Site design by Joseph Khawly</span>
      </div>
    </footer>
  )
}
