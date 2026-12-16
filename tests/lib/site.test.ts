import { afterEach, describe, expect, it, vi } from 'vitest'

async function loadSite() {
  vi.resetModules()
  return await import('@/lib/site')
}

describe('site', () => {
  const originalEnv = { ...process.env }

  afterEach(() => {
    process.env = { ...originalEnv }
  })

  describe('SITE_URL', () => {
    it('strips a trailing slash', async () => {
      process.env.NEXT_PUBLIC_SITE_URL = 'https://unbox.co.nz/'
      const { SITE_URL } = await loadSite()
      expect(SITE_URL).toBe('https://unbox.co.nz')
    })

    it('leaves a URL without trailing slash alone', async () => {
      process.env.NEXT_PUBLIC_SITE_URL = 'https://unbox.co.nz'
      const { SITE_URL } = await loadSite()
      expect(SITE_URL).toBe('https://unbox.co.nz')
    })

    it('defaults to localhost:3000 without the env var', async () => {
      delete process.env.NEXT_PUBLIC_SITE_URL
      const { SITE_URL } = await loadSite()
      expect(SITE_URL).toBe('http://localhost:3000')
    })
  })

  describe('absoluteUrl', () => {
    it('adds a leading slash when the path has none', async () => {
      process.env.NEXT_PUBLIC_SITE_URL = 'https://unbox.co.nz'
      const { absoluteUrl } = await loadSite()
      expect(absoluteUrl('videos')).toBe('https://unbox.co.nz/videos')
    })

    it('preserves an existing leading slash', async () => {
      process.env.NEXT_PUBLIC_SITE_URL = 'https://unbox.co.nz'
      const { absoluteUrl } = await loadSite()
      expect(absoluteUrl('/videos')).toBe('https://unbox.co.nz/videos')
    })
  })

  describe('INDEXING_ALLOWED', () => {
    it('is true only when ALLOW_INDEXING is "true"', async () => {
      process.env.ALLOW_INDEXING = 'true'
      const a = await loadSite()
      expect(a.INDEXING_ALLOWED).toBe(true)
    })
    it('is false for any other value', async () => {
      process.env.ALLOW_INDEXING = '1'
      const a = await loadSite()
      expect(a.INDEXING_ALLOWED).toBe(false)

      process.env.ALLOW_INDEXING = 'TRUE'
      const b = await loadSite()
      expect(b.INDEXING_ALLOWED).toBe(false)
    })
    it('is false when ALLOW_INDEXING is unset', async () => {
      delete process.env.ALLOW_INDEXING
      const { INDEXING_ALLOWED } = await loadSite()
      expect(INDEXING_ALLOWED).toBe(false)
    })
  })
})
