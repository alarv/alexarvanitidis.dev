'use client'
import { TextEffect } from '@/components/ui/text-effect'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Blog', href: '/blog/1' },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="mb-8 flex items-center gap-5">
      <Link href="/">
        <div className="z-10 cursor-pointer" draggable="false">
          <Image
            alt="Photo of Alex Arvanitidis"
            width={72}
            height={72}
            src="/alex-arvanitidis.jpg"
            className="rounded-full"
            loading="eager"
          />
        </div>
      </Link>
      <div className="flex flex-col gap-1 tracking-wide">
        <Link href="/" className="font-medium text-black dark:text-white">
          Alex Arvanitidis
        </Link>
        <TextEffect
          as="p"
          preset="fade"
          per="char"
          className="text-zinc-600 dark:text-zinc-500"
          delay={0.5}
        >
          Machine Learning Engineer
        </TextEffect>
        <nav
          aria-label="Primary"
          className="mt-1 -ml-3 flex flex-wrap items-center gap-0.5 text-sm"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href.startsWith('/blog') && pathname.startsWith('/blog')

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-full px-3 py-1 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50',
                  isActive &&
                    'bg-zinc-100 font-medium text-zinc-950 dark:bg-zinc-900 dark:text-zinc-50',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
