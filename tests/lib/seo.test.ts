import { describe, expect, it } from 'vitest'
import { seoFields } from '@/lib/seo'
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/site'

describe('seoFields', () => {
  const base = {
    title: 'Hello',
    description: 'A description',
    path: '/videos/foo',
  }

  it('sets canonical path on alternates', () => {
    const r = seoFields(base)
    expect(r.alternates.canonical).toBe('/videos/foo')
  })

  it('falls back to DEFAULT_OG_IMAGE when no image is given', () => {
    const r = seoFields(base)
    expect(r.twitter.images).toEqual([DEFAULT_OG_IMAGE])
    expect(r.og.images).toEqual([DEFAULT_OG_IMAGE])
  })

  it('uses the provided image when given', () => {
    const r = seoFields({ ...base, image: '/images/custom.jpg' })
    expect(r.twitter.images).toEqual(['/images/custom.jpg'])
    expect(r.og.images).toEqual(['/images/custom.jpg'])
  })

  it('falls back to default when image is null', () => {
    const r = seoFields({ ...base, image: null })
    expect(r.og.images).toEqual([DEFAULT_OG_IMAGE])
  })

  it('populates twitter fields', () => {
    const r = seoFields(base)
    expect(r.twitter).toMatchObject({
      card: 'summary_large_image',
      title: 'Hello',
      description: 'A description',
    })
  })

  it('populates og fields including site name and locale', () => {
    const r = seoFields(base)
    expect(r.og).toMatchObject({
      title: 'Hello',
      description: 'A description',
      url: '/videos/foo',
      siteName: SITE_NAME,
      locale: 'en_NZ',
    })
  })

  it('exposes top-level title and description', () => {
    const r = seoFields(base)
    expect(r.title).toBe('Hello')
    expect(r.description).toBe('A description')
  })
})
