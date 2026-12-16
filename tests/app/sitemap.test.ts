import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const publicFetchMock = vi.fn()

async function loadSitemap(guidelinesApproved: boolean) {
  vi.resetModules()
  vi.doMock('@/lib/api', () => ({
    publicFetch: publicFetchMock,
    ApiError: class extends Error {
      status = 0
    },
    orNotFound: (e: unknown) => {
      throw e
    },
  }))
  vi.doMock('@/data/guidelines', () => ({ GUIDELINES_APPROVED: guidelinesApproved }))
  return await import('@/app/sitemap')
}

describe('sitemap', () => {
  const originalEnv = { ...process.env }

  beforeEach(() => {
    publicFetchMock.mockReset()
    process.env.NEXT_PUBLIC_SITE_URL = 'https://unbox.co.nz'
  })

  afterEach(() => {
    process.env = { ...originalEnv }
    vi.doUnmock('@/lib/api')
    vi.doUnmock('@/data/guidelines')
  })

  it('includes the static pages', async () => {
    publicFetchMock.mockResolvedValue({ videos: [], blogs: [], categories: [] })
    const { default: sitemap } = await loadSitemap(false)
    const result = await sitemap()
    const urls = result.map((e) => e.url)
    expect(urls).toContain('https://unbox.co.nz/')
    expect(urls).toContain('https://unbox.co.nz/videos')
    expect(urls).toContain('https://unbox.co.nz/blogs')
  })

  it('omits /guidelines when GUIDELINES_APPROVED is false', async () => {
    publicFetchMock.mockResolvedValue({ videos: [], blogs: [], categories: [] })
    const { default: sitemap } = await loadSitemap(false)
    const urls = (await sitemap()).map((e) => e.url)
    expect(urls).not.toContain('https://unbox.co.nz/guidelines')
  })

  it('includes /guidelines when GUIDELINES_APPROVED is true', async () => {
    publicFetchMock.mockResolvedValue({ videos: [], blogs: [], categories: [] })
    const { default: sitemap } = await loadSitemap(true)
    const urls = (await sitemap()).map((e) => e.url)
    expect(urls).toContain('https://unbox.co.nz/guidelines')
  })

  // it.fails(
  //   'maps categories to /topics/<slug> (the actual route is /topics/[slug], not /categories/[slug])',
  //   async () => {
  //     publicFetchMock.mockResolvedValue({
  //       videos: [],
  //       blogs: [],
  //       categories: [{ slug: 'news' }],
  //     })
  //     const { default: sitemap } = await loadSitemap(false)
  //     const urls = (await sitemap()).map((e) => e.url)
  //     expect(urls).toContain('https://unbox.co.nz/topics/news')
  //   },
  // )

  it('includes video and blog entries with the right paths', async () => {
    publicFetchMock.mockResolvedValue({
      videos: [{ slug: 'v1', updated_at: '2026-01-01T00:00:00Z' }],
      blogs: [{ slug: 'b1', updated_at: '2026-02-01T00:00:00Z' }],
      categories: [],
    })
    const { default: sitemap } = await loadSitemap(false)
    const urls = (await sitemap()).map((e) => e.url)
    expect(urls).toContain('https://unbox.co.nz/videos/v1')
    expect(urls).toContain('https://unbox.co.nz/blogs/b1')
  })

  it('sets lastModified for videos and blogs', async () => {
    publicFetchMock.mockResolvedValue({
      videos: [{ slug: 'v1', updated_at: '2026-01-01T00:00:00Z' }],
      blogs: [{ slug: 'b1', updated_at: '2026-02-01T00:00:00Z' }],
      categories: [],
    })
    const { default: sitemap } = await loadSitemap(false)
    const result = await sitemap()
    const video = result.find((e) => e.url === 'https://unbox.co.nz/videos/v1')
    expect(video?.lastModified).toEqual(new Date('2026-01-01T00:00:00Z'))
  })

  it('returns only static pages when the API throws', async () => {
    publicFetchMock.mockRejectedValue(new Error('API down'))
    const { default: sitemap } = await loadSitemap(false)
    const result = await sitemap()
    expect(result.map((e) => e.url)).toEqual([
      'https://unbox.co.nz/',
      'https://unbox.co.nz/videos',
      'https://unbox.co.nz/blogs',
    ])
  })
})
