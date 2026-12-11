import Image from 'next/image'
import Link from 'next/link'
import BlogCard from '@/components/common/BlogCard'
import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { getBlog } from '@/lib/data'
import { formatDate } from '@/lib/format'
import { seoFields } from '@/lib/seo'
import { SITE_NAME,absoluteUrl } from '@/lib/site'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { blog } = await getBlog(slug)
  const s = seoFields({
    title: blog.title,
    description: blog.excerpt || blog.title,
    path: `/blogs/${slug}`,
    image: blog.cover_image?.url,
  })
  return {
    title: s.title,
    description: s.description,
    alternates: s.alternates,
    twitter: s.twitter,
    openGraph: {
      type: 'article',
      ...s.og,
      publishedTime: blog.published_at,
      modifiedTime: blog.updated_at,
      authors: [blog.contributor_name],
    },
  }
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params
  const { blog, related } = await getBlog(slug)

  const { category, cover_image } = blog
  const categoryHref = category
    ? `/blogs?category=${encodeURIComponent(category.slug)}`
    : '/blogs'

  return (
    <div className="min-h-screen bg-white px-8 py-12 text-ink">
            <JsonLd
              data={{
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: blog.title,
                description: blog.excerpt || undefined,
                image: blog.cover_image ? [blog.cover_image.url] : undefined,
                datePublished: blog.published_at,
                dateModified: blog.updated_at,
                author: { '@type': 'Person', name: blog.contributor_name },
                publisher: { '@type': 'Organization', name: SITE_NAME },
                mainEntityOfPage: absoluteUrl(`/blogs/${slug}`),
              }}
            />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16">
        <article className="mx-auto flex w-full max-w-7xl flex-col gap-8">
          <Link
            href="/blogs"
            className="group inline-flex w-fit items-center gap-2 text-sm text-ink/60 hover:text-ink"
          >
            <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
            All blogs
          </Link>

          <header className="flex flex-col gap-5">
            {category && (
              <Link
                href={categoryHref}
                className="w-fit px-2.5 py-1 font-heading text-xs uppercase tracking-wider"
                style={{ backgroundColor: category.color_hex, color: category.text_color_hex }}
              >
                {category.name}
              </Link>
            )}
            <h1 className="font-heading text-3xl uppercase leading-tight md:text-5xl">
              {blog.title}
            </h1>
            <p className="text-sm text-ink/60">
              {blog.contributor_name} · {formatDate(blog.published_at)} · {blog.reading_minutes} min read
            </p>
          </header>

          {cover_image && (
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink/10">
              <Image
                src={cover_image.url}
                alt={cover_image.alt_text || blog.title}
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          {/* Django cleans this HTML (nh3) when the blog is saved, so it is safe to render. */}
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </article>

        {related.length > 0 && (
          <section className="flex w-full flex-col gap-6 border-t border-ink/10 pt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-heading text-2xl uppercase md:text-3xl">
                More <span className="text-violet-deep">stories</span>
              </h2>
              <Link href={categoryHref} className="text-sm text-ink/60 hover:text-ink">
                See all →
              </Link>
            </div>
            <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
              {related.slice(0, 3).map((b) => (
                <BlogCard key={b.slug} blog={b} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}