import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogFeed from '@/app/blog/components/BlogFeed'
import { BLOG_PAGE_SIZE, BLOG_POSTS } from '@/app/data'

export const metadata: Metadata = {
  title:
    'Blog | Alex Arvanitidis - Machine Learning Engineer & Full-Stack engineer',
  description:
    'Personal blog by Alex Arvanitidis, sharing insights on machine learning, software engineering, web development, and personal growth. Follow along for tutorials, thoughts on tech trends, and behind-the-scenes on building Jaqpot and other projects.',
}

export default async function Page({
  params,
}: {
  params: Promise<{ page: string }>
}) {
  const { page } = await params
  if (!/^\d+$/.test(page)) notFound()

  const pageNum = Number(page)
  const totalPages = Math.ceil(BLOG_POSTS.length / BLOG_PAGE_SIZE)
  if (pageNum < 1 || pageNum > totalPages) notFound()

  return (
    <div className="not-prose">
      <BlogFeed page={pageNum} />
    </div>
  )
}
