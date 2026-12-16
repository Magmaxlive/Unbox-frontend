import Link from 'next/link'
import BlogCard from '@/components/common/BlogCard'
import VideoCard from '@/components/common/VideoCard'
import { publicFetch } from '@/lib/api'
import { formatCounts } from '@/lib/format'
import type { Metadata } from 'next'
import { getCategory } from '@/lib/data'
import { seoFields } from '@/lib/seo'
import type {
  Paginated,
  PublicBlog,
  PublicCategoryWithCounts,
  PublicVideo,
} from '@/types/api'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)
  const isEmpty = category.video_count + category.blog_count === 0
  const s = seoFields({
    title: category.name,
    description:
      category.description || `Videos and blogs on ${category.name} from across New Zealand.`,
    path: `/topics/${slug}`,
  })
  return {
    title: s.title,
    description: s.description,
    alternates: s.alternates,
    twitter: s.twitter,
    openGraph: { type: 'website', ...s.og },
    ...(isEmpty && { robots: { index: false, follow: true } }),
  }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const q = encodeURIComponent(slug)

  const [category, videos, blogs] = await Promise.all([
    getCategory(slug),
    publicFetch<Paginated<PublicVideo>>(`videos/?category=${q}`, { tags: ['videos'] }),
    publicFetch<Paginated<PublicBlog>>(`blogs/?category=${q}`, { tags: ['blogs'] }),
  ])

  return (
    <div>
      <section
        className="px-8 py-20"
        style={{ backgroundColor: category.color_hex, color: category.text_color_hex }}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5">
          <Link href="/#topics" className="w-fit text-sm opacity-70 hover:opacity-100">
            ← All topics
          </Link>

          {category.color_name && (
            <p className="font-heading text-xs uppercase tracking-widest opacity-80">
              {category.color_name}
            </p>
          )}

          <h1 className="font-heading text-4xl uppercase leading-none md:text-6xl tablet:text-7xl">
            {category.name}
          </h1>

          {category.description && (
            <p className="max-w-2xl text-lg leading-relaxed opacity-90">{category.description}</p>
          )}

          {category.video_count + category.blog_count > 0 && (
            <p className="text-sm opacity-70">
              {formatCounts(category.video_count, category.blog_count)}
            </p>
          )}


        </div>
      </section>

        {videos.count === 0 && blogs.count === 0 && (
        <section className="bg-ink px-8 py-20">
          <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6">
            <h2 className="font-heading text-2xl uppercase text-white md:text-3xl">
              <span className="text-volt">Nothing here yet</span>
            </h2>
            <p className="text-lg leading-relaxed text-soft">
              New {category.name} stories from across New Zealand are on the way. In the
              meantime, have a look at what else is new.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/videos"
                className="bg-violet px-6 py-3 font-heading text-sm uppercase tracking-wider text-white hover:opacity-90"
              >
                Browse videos
              </Link>
              <Link
                href="/blogs"
                className="bg-violet px-6 py-3 font-heading text-sm uppercase tracking-wider text-white hover:opacity-90"
              >
                Browse blogs
              </Link>
              <Link
                href="/#topics"
                className="border border-white/40 px-6 py-3 font-heading text-sm uppercase tracking-wider text-white hover:border-white"
              >
                All topics
              </Link>
            </div>
          </div>
        </section>
      )}

      {videos.count > 0 && (
        <section className="bg-ink px-8 py-16">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-heading text-2xl uppercase text-white md:text-3xl">
                <span className="text-volt">Videos</span>
              </h2>
              {videos.count > 4 && (
                <Link href={`/videos?category=${q}`} className="text-sm text-soft hover:text-white">
                  See all {videos.count} →
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 tablet:grid-cols-4">
              {videos.results.slice(0, 4).map((video) => (
                <VideoCard key={video.slug} video={video} />
              ))}
            </div>
          </div>
        </section>
      )}

      {blogs.count > 0 && (
        <section className="bg-white px-8 py-16">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-heading text-2xl uppercase text-ink md:text-3xl">
                <span className="text-violet-deep">Blogs</span>
              </h2>
              {blogs.count > 3 && (
                <Link href={`/blogs?category=${q}`} className="text-sm text-ink/60 hover:text-ink">
                  See all {blogs.count} →
                </Link>
              )}
            </div>
            <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
              {blogs.results.slice(0, 3).map((blog) => (
                <BlogCard key={blog.slug} blog={blog} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}