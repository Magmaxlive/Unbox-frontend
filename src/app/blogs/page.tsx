import SectionHeading from '@/components/common/SectionHeading'
import BlogCard from '@/components/common/BlogCard'
import CategoryChips from '@/components/common/CategoryChips'
import Pagination from '@/components/common/Pagination'
import { orNotFound, publicFetch } from '@/lib/api'
import type { Metadata } from 'next'
import { seoFields } from '@/lib/seo'
import {
  PAGE_SIZE,
  type Paginated,
  type PublicBlog,
  type PublicCategoryWithCounts,
} from '@/types/api'

const s = seoFields({
  title : 'Blogs',
  description : 'The latest blogs from out contributors accross New Zealand.',
  path : '/blogs'
})

export const metadata: Metadata = {
  title : s.title,
  description : s.description,
  alternates : s.alternates,
  twitter : s.twitter,
  openGraph : { type : 'website', ...s.og }
}

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

export default async function BlogsPage({ searchParams }: Props) {
  const sp = await searchParams
  const category = first(sp.category)
  const page = Math.max(1, Number.parseInt(first(sp.page) ?? '1', 10) || 1)

  const query = new URLSearchParams({ page: String(page) })
  if (category) query.set('category', category)

  const [data, categories] = await Promise.all([
    publicFetch<Paginated<PublicBlog>>(`blogs/?${query}`, { tags: ['blogs'] }).catch(orNotFound),
    publicFetch<PublicCategoryWithCounts[]>('categories/', { tags: ['categories'] }),
  ])

  const totalPages = Math.max(1, Math.ceil(data.count / PAGE_SIZE))

  return (
    <div className="min-h-screen bg-white px-8 py-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <SectionHeading
          eyebrow="Blogs"
          eyebrowBg="bg-cyan"
          main={
            <>
              Read the <span className="text-violet-deep">story.</span>
            </>
          }
          description="Longer reads from our contributors across New Zealand."
        />

        <CategoryChips
          categories={categories.filter((c) => c.blog_count > 0)}
          active={category}
          basePath="/blogs"
          tone="light"
        />

        {data.results.length === 0 ? (
          <p className="py-10 text-ink/60">No blogs here yet. Check back soon.</p>
        ) : (
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {data.results.map((blog) => (
              <BlogCard key={blog.slug} blog={blog} />
            ))}
          </div>
        )}

        <Pagination
          basePath="/blogs"
          page={page}
          totalPages={totalPages}
          params={{ category }}
          tone="light"
        />
      </div>
    </div>
  )
}