import type { MetadataRoute } from 'next'
import { publicFetch } from '@/lib/api'
import { absoluteUrl } from '@/lib/site'
import { GUIDELINES_APPROVED } from '@/data/guidelines'

export const revalidate = 3600

type SitemapResponse = {
  videos: { slug: string; updated_at: string }[]
  blogs: { slug: string; updated_at: string }[]
  categories: { slug: string }[]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/') },
    { url: absoluteUrl('/videos') },
    { url: absoluteUrl('/blogs') },
     ...(GUIDELINES_APPROVED ? [{ url: absoluteUrl('/guidelines') }] : []),
  ]

  try {
    const data = await publicFetch<SitemapResponse>('sitemap/', {
      revalidate: 3600,
      tags: ['sitemap', 'videos', 'blogs', 'categories'],
    })
    return [
      ...pages,
      ...data.categories.map((c) => ({ url: absoluteUrl(`/categories/${c.slug}`) })),
      ...data.videos.map((v) => ({
        url: absoluteUrl(`/videos/${v.slug}`),
        lastModified: new Date(v.updated_at),
      })),
      ...data.blogs.map((b) => ({
        url: absoluteUrl(`/blogs/${b.slug}`),
        lastModified: new Date(b.updated_at),
      })),
    ]
  } catch {
    // If the API is down, serve the fixed pages rather than failing the build.
    return pages
  }
}