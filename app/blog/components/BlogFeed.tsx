'use client'

import { AnimatedBackground } from '@/components/ui/animated-background'
import { BLOG_PAGE_SIZE, BLOG_POSTS } from '@/app/data'
import { formatDistance } from 'date-fns/formatDistance'
import Link from 'next/link'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

interface BlogFeedProps {
  page: number
  showAllLink?: boolean
}

export default function BlogFeed({ page, showAllLink = false }: BlogFeedProps) {
  const blogPage = BLOG_POSTS.slice(
    (page - 1) * BLOG_PAGE_SIZE,
    page * BLOG_PAGE_SIZE,
  )
  const totalPages = Math.ceil(BLOG_POSTS.length / BLOG_PAGE_SIZE)

  return (
    <>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <Link href="/blog/1">
          <h3 className="text-lg font-medium">Blog</h3>
        </Link>
        {showAllLink && (
          <Link
            href="/blog/1"
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            All posts &rarr;
          </Link>
        )}
      </div>
      <div className="flex flex-col space-y-0">
        <div className="flex flex-col gap-5">
          <div>
            {blogPage.map((post) => (
              <AnimatedBackground
                enableHover
                className="h-full w-full rounded-lg bg-zinc-100 dark:bg-zinc-900/80"
                transition={{
                  type: 'spring',
                  bounce: 0,
                  duration: 0.2,
                }}
                key={post.uid}
              >
                <Link
                  className="-mx-3 rounded-xl p-3 no-underline"
                  href={post.link}
                  data-id={post.uid}
                >
                  <div className="flex items-center gap-4">
                    {post.image && (
                      <img
                        src={post.image}
                        alt=""
                        loading="lazy"
                        className="h-16 w-16 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="flex flex-col space-y-1">
                      <h4 className="my-2 font-medium dark:text-zinc-100">
                        {post.title}
                      </h4>
                      <p className="text-zinc-500 dark:text-zinc-400">
                        {post.description}
                      </p>
                      <p className="text-xs text-zinc-400 dark:text-zinc-500">
                        {formatDistance(new Date(post.date), new Date(), {
                          addSuffix: true,
                        })}
                      </p>
                    </div>
                  </div>
                </Link>
              </AnimatedBackground>
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination>
              <PaginationContent>
                {page > 1 && (
                  <PaginationItem>
                    <PaginationPrevious href={`/blog/${page - 1}`} />
                  </PaginationItem>
                )}
                <PaginationItem>
                  <PaginationLink href="#">{page}</PaginationLink>
                </PaginationItem>
                {/*<PaginationItem>*/}
                {/*  <PaginationEllipsis />*/}
                {/*</PaginationItem>*/}
                {page < totalPages && (
                  <PaginationItem>
                    <PaginationNext href={`/blog/${page + 1}`} />
                  </PaginationItem>
                )}
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </div>
    </>
  )
}
