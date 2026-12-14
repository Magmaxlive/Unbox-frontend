import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

async function loadApi() {
  vi.resetModules()
  return await import('@/lib/api')
}

function mockFetchResponse(opts: { ok?: boolean; status?: number; body?: unknown }) {
  const ok = opts.ok ?? true
  const status = opts.status ?? (ok ? 200 : 500)
  return {
    ok,
    status,
    json: async () => opts.body ?? {},
  } as unknown as Response
}

describe('publicFetch', () => {
  const originalEnv = { ...process.env }
  const fetchMock = vi.fn()

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    process.env = { ...originalEnv }
    vi.unstubAllGlobals()
  })

  it('throws when UNBOX_API_URL is unset', async () => {
    delete process.env.UNBOX_API_URL
    const { publicFetch } = await loadApi()
    await expect(publicFetch('videos/')).rejects.toThrow(/UNBOX_API_URL/)
  })

  it('does NOT send X-Unbox-Site-Key when PUBLIC_SITE_API_KEY is unset', async () => {
    process.env.UNBOX_API_URL = 'https://api.example.com'
    delete process.env.PUBLIC_SITE_API_KEY
    fetchMock.mockResolvedValue(mockFetchResponse({ body: { ok: true } }))
    const { publicFetch } = await loadApi()
    await publicFetch('videos/')
    const call = fetchMock.mock.calls[0]
    expect(call[1].headers).not.toHaveProperty('X-Unbox-Site-Key')
  })

  it('sends X-Unbox-Site-Key when PUBLIC_SITE_API_KEY is set', async () => {
    process.env.UNBOX_API_URL = 'https://api.example.com'
    process.env.PUBLIC_SITE_API_KEY = 'secret-abc'
    fetchMock.mockResolvedValue(mockFetchResponse({ body: { ok: true } }))
    const { publicFetch } = await loadApi()
    await publicFetch('videos/')
    const call = fetchMock.mock.calls[0]
    expect(call[1].headers['X-Unbox-Site-Key']).toBe('secret-abc')
  })

  it('does not produce a double slash between base URL and path', async () => {
    process.env.UNBOX_API_URL = 'https://api.example.com/'
    fetchMock.mockResolvedValue(mockFetchResponse({ body: {} }))
    const { publicFetch } = await loadApi()
    await publicFetch('videos/foo/')
    const url = fetchMock.mock.calls[0][0] as string
    expect(url).toBe('https://api.example.com/videos/foo/')
    expect(url).not.toMatch(/([^:])\/\//)
  })

  it('passes revalidate and tags to fetch', async () => {
    process.env.UNBOX_API_URL = 'https://api.example.com'
    fetchMock.mockResolvedValue(mockFetchResponse({ body: {} }))
    const { publicFetch } = await loadApi()
    await publicFetch('videos/', { revalidate: 120, tags: ['videos', 'home'] })
    const init = fetchMock.mock.calls[0][1]
    expect(init.next).toEqual({ revalidate: 120, tags: ['videos', 'home'] })
  })

  it('uses revalidate=60 by default', async () => {
    process.env.UNBOX_API_URL = 'https://api.example.com'
    fetchMock.mockResolvedValue(mockFetchResponse({ body: {} }))
    const { publicFetch } = await loadApi()
    await publicFetch('videos/')
    const init = fetchMock.mock.calls[0][1]
    expect(init.next.revalidate).toBe(60)
  })

  it('throws ApiError with status on non-OK', async () => {
    process.env.UNBOX_API_URL = 'https://api.example.com'
    fetchMock.mockResolvedValue(mockFetchResponse({ ok: false, status: 404 }))
    const { publicFetch, ApiError } = await loadApi()
    try {
      await publicFetch('videos/missing/')
      throw new Error('should have thrown')
    } catch (e) {
      expect(e).toBeInstanceOf(ApiError)
      expect((e as InstanceType<typeof ApiError>).status).toBe(404)
    }
  })

  it('returns parsed JSON on success', async () => {
    process.env.UNBOX_API_URL = 'https://api.example.com'
    fetchMock.mockResolvedValue(mockFetchResponse({ body: { slug: 'foo' } }))
    const { publicFetch } = await loadApi()
    const res = await publicFetch<{ slug: string }>('videos/foo/')
    expect(res).toEqual({ slug: 'foo' })
  })
})

describe('orNotFound', () => {
  const notFoundMock = vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  })

  beforeEach(() => {
    vi.resetModules()
    vi.doMock('next/navigation', () => ({ notFound: notFoundMock }))
    notFoundMock.mockClear()
  })

  afterEach(() => {
    vi.doUnmock('next/navigation')
  })

  it('calls notFound() on a 404 ApiError', async () => {
    const { ApiError, orNotFound } = await import('@/lib/api')
    expect(() => orNotFound(new ApiError(404, 'missing'))).toThrow('NEXT_NOT_FOUND')
    expect(notFoundMock).toHaveBeenCalledOnce()
  })

  it('rethrows non-404 ApiError without calling notFound', async () => {
    const { ApiError, orNotFound } = await import('@/lib/api')
    const err = new ApiError(500, 'server oops')
    expect(() => orNotFound(err)).toThrow(err)
    expect(notFoundMock).not.toHaveBeenCalled()
  })

  it('rethrows non-ApiError values without calling notFound', async () => {
    const { orNotFound } = await import('@/lib/api')
    const err = new Error('network boom')
    expect(() => orNotFound(err)).toThrow(err)
    expect(notFoundMock).not.toHaveBeenCalled()
  })
})
