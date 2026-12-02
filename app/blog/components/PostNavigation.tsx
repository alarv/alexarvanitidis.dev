'use client'

import { BLOG_POSTS } from '@/app/data'
import { cn } from '@/lib/utils'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'

type Post = (typeof BLOG_POSTS)[number]

function PostLink({
  post,
  direction,
}: {
  post: Post
  direction: 'newer' | 'older'
}) {
  const isNewer = direction === 'newer'

  return (
    <Link
      href={post.link}
      className={cn(
        'group flex flex-col gap-1 rounded-xl border border-zinc-200 p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900/60',
        !isNewer && 'sm:items-end sm:text-right',
      )}
    >
      <span className="flex items-center gap-1 text-xs tracking-wide text-zinc-400 uppercase dark:text-zinc-500">
        {isNewer && <ArrowLeftIcon className="h-3 w-3" />}
        {isNewer ? 'Newer post' : 'Older post'}
        {!isNewer && <ArrowRightIcon className="h-3 w-3" />}
      </span>
      <span className="font-medium text-zinc-900 dark:text-zinc-100">
        {post.title}
      </span>
    </Link>
  )
}

export default function PostNavigation({ pathname }: { pathname: string }) {
  const index = BLOG_POSTS.findIndex((post) => post.link === pathname)
  if (index === -1) return null

  const newer = index > 0 ? BLOG_POSTS[index - 1] : null
  const older = index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null
  if (!newer && !older) return null

  return (
    <nav
      aria-label="Post navigation"
      className="not-prose my-10 grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      {newer ? (
        <PostLink post={newer} direction="newer" />
      ) : (
        <div className="hidden sm:block" />
      )}
      {older && <PostLink post={older} direction="older" />}
    </nav>
  )
}
