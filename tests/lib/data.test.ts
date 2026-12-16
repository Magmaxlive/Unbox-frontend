import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const publicFetchMock = vi.fn()
const notFoundMock = vi.fn(() => {
  throw new Error('NEXT_NOT_FOUND')
})

class MockApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function loadData() {
  vi.resetModules()
  vi.doMock('next/navigation', () => ({ notFound: notFoundMock }))
  vi.doMock('@/lib/api', () => ({
    ApiError: MockApiError,
    publicFetch: publicFetchMock,
    orNotFound: (error: unknown): never => {
      if (error instanceof MockApiError && error.status === 404) notFoundMock()
      throw error
    },
  }))
  return await import('@/lib/data')
}

describe('data layer', () => {
  beforeEach(() => {
    publicFetchMock.mockReset()
    notFoundMock.mockClear()
  })

  afterEach(() => {
    vi.doUnmock('@/lib/api')
    vi.doUnmock('next/navigation')
  })

  describe('getVideo', () => {
    it('URL-encodes the slug in the path', async () => {
      publicFetchMock.mockResolvedValue({ slug: 'a b' })
      const { getVideo } = await loadData()
      await getVideo('a b/c')
      expect(publicFetchMock).toHaveBeenCalledWith(
        'videos/a%20b%2Fc/',
        expect.objectContaining({ tags: ['videos', 'video:a b/c'] }),
      )
    })

    it('turns a 404 ApiError into notFound()', async () => {
      publicFetchMock.mockRejectedValue(new MockApiError(404, 'nope'))
      const { getVideo } = await loadData()
      await expect(getVideo('missing')).rejects.toThrow('NEXT_NOT_FOUND')
      expect(notFoundMock).toHaveBeenCalledOnce()
    })

    it('rethrows a non-404 error', async () => {
      publicFetchMock.mockRejectedValue(new MockApiError(500, 'oops'))
      const { getVideo } = await loadData()
      await expect(getVideo('x')).rejects.toThrow('oops')
      expect(notFoundMock).not.toHaveBeenCalled()
    })
  })

  describe('getBlog', () => {
    it('URL-encodes the slug', async () => {
      publicFetchMock.mockResolvedValue({ slug: 'x' })
      const { getBlog } = await loadData()
      await getBlog('hello world')
      expect(publicFetchMock).toHaveBeenCalledWith(
        'blogs/hello%20world/',
        expect.objectContaining({ tags: ['blogs', 'blog:hello world'] }),
      )
    })

    it('turns a 404 into notFound()', async () => {
      publicFetchMock.mockRejectedValue(new MockApiError(404, 'nope'))
      const { getBlog } = await loadData()
      await expect(getBlog('missing')).rejects.toThrow('NEXT_NOT_FOUND')
    })
  })

  describe('getCategory', () => {
    it('URL-encodes the slug', async () => {
      publicFetchMock.mockResolvedValue({ slug: 'x' })
      const { getCategory } = await loadData()
      await getCategory('a/b')
      expect(publicFetchMock).toHaveBeenCalledWith(
        'categories/a%2Fb/',
        expect.objectContaining({ tags: ['categories', 'category:a/b'] }),
      )
    })

    it('turns a 404 into notFound()', async () => {
      publicFetchMock.mockRejectedValue(new MockApiError(404, 'nope'))
      const { getCategory } = await loadData()
      await expect(getCategory('missing')).rejects.toThrow('NEXT_NOT_FOUND')
    })
  })
})
