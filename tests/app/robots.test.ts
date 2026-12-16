import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

async function loadRobots() {
  vi.resetModules()
  return (await import('@/app/robots')).default
}

describe('robots', () => {
  const originalEnv = { ...process.env }

  beforeEach(() => {
    process.env.NEXT_PUBLIC_SITE_URL = 'https://unbox.co.nz'
  })

  afterEach(() => {
    process.env = { ...originalEnv }
  })

  it('disallows all when ALLOW_INDEXING is not "true"', async () => {
    delete process.env.ALLOW_INDEXING
    const robots = await loadRobots()
    const r = robots()
    expect(r).toEqual({ rules: { userAgent: '*', disallow: '/' } })
  })

  it('allows and emits sitemap when ALLOW_INDEXING is "true"', async () => {
    process.env.ALLOW_INDEXING = 'true'
    const robots = await loadRobots()
    const r = robots()
    expect(r).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: 'https://unbox.co.nz/sitemap.xml',
    })
  })
})
