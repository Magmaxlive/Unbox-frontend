import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const revalidateTagMock = vi.fn()
const revalidatePathMock = vi.fn()

async function loadRoute() {
  vi.resetModules()
  vi.doMock('next/cache', () => ({
    revalidateTag: revalidateTagMock,
    revalidatePath: revalidatePathMock,
  }))
  return await import('@/app/api/revalidate/route')
}

function makeRequest(opts: { secret?: string | null; body?: string }) {
  const headers = new Headers()
  if (opts.secret !== null && opts.secret !== undefined) {
    headers.set('x-revalidate-secret', opts.secret)
  }
  return new Request('http://localhost/api/revalidate', {
    method: 'POST',
    headers,
    body: opts.body,
  }) as unknown as import('next/server').NextRequest
}

describe('POST /api/revalidate', () => {
  const originalEnv = { ...process.env }

  beforeEach(() => {
    revalidateTagMock.mockReset()
    revalidatePathMock.mockReset()
  })

  afterEach(() => {
    process.env = { ...originalEnv }
    vi.doUnmock('next/cache')
  })

  it('returns 503 when REVALIDATE_SECRET is unset', async () => {
    delete process.env.REVALIDATE_SECRET
    const { POST } = await loadRoute()
    const res = await POST(makeRequest({ secret: 'anything', body: '{}' }))
    expect(res.status).toBe(503)
  })

  it('returns 401 when the secret header is missing', async () => {
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    const res = await POST(makeRequest({ secret: null, body: '{}' }))
    expect(res.status).toBe(401)
  })

  it('returns 401 when the secret is wrong', async () => {
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    const res = await POST(makeRequest({ secret: 'nope', body: '{}' }))
    expect(res.status).toBe(401)
  })

  it('returns 400 for invalid JSON', async () => {
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    const res = await POST(makeRequest({ secret: 's3cret', body: 'not-json' }))
    expect(res.status).toBe(400)
  })

  it('returns 400 when no valid tags are provided', async () => {
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    const res = await POST(
      makeRequest({ secret: 's3cret', body: JSON.stringify({ tags: ['bogus'] }) }),
    )
    expect(res.status).toBe(400)
  })

  it('returns 400 when tags is not an array', async () => {
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    const res = await POST(
      makeRequest({ secret: 's3cret', body: JSON.stringify({ tags: 'videos' }) }),
    )
    expect(res.status).toBe(400)
  })

  it('returns 200 and ignores unknown tags alongside valid ones', async () => {
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    const res = await POST(
      makeRequest({
        secret: 's3cret',
        body: JSON.stringify({ tags: ['videos', 'bogus'] }),
      }),
    )
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.revalidated).toEqual(['videos'])
  })

  it('calls revalidateTag with { expire: 0 } for each tag', async () => {
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    await POST(
      makeRequest({
        secret: 's3cret',
        body: JSON.stringify({ tags: ['videos', 'blogs'] }),
      }),
    )
    expect(revalidateTagMock).toHaveBeenCalledWith('videos', { expire: 0 })
    expect(revalidateTagMock).toHaveBeenCalledWith('blogs', { expire: 0 })
  })

  it('calls revalidatePath for mapped pages', async () => {
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    await POST(
      makeRequest({ secret: 's3cret', body: JSON.stringify({ tags: ['videos'] }) }),
    )
    expect(revalidatePathMock).toHaveBeenCalledWith('/videos', undefined)
    expect(revalidatePathMock).toHaveBeenCalledWith('/videos/[slug]', 'page')
  })

  it('does not revalidate the same path twice when several tags map to it', async () => {
    // 'home' and 'videos' both include '/videos'? No — only 'videos' does.
    // Instead construct an overlap: videos sent twice should still path-dedupe.
    process.env.REVALIDATE_SECRET = 's3cret'
    const { POST } = await loadRoute()
    await POST(
      makeRequest({
        secret: 's3cret',
        body: JSON.stringify({ tags: ['videos', 'videos'] }),
      }),
    )
    const videosCalls = revalidatePathMock.mock.calls.filter(
      ([p]) => p === '/videos',
    )
    expect(videosCalls).toHaveLength(1)
  })
})
