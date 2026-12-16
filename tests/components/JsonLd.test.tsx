import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import React from 'react'
import JsonLd from '@/components/seo/JsonLd'

describe('JsonLd', () => {
  it('escapes "<" so a hostile title cannot break out of the script tag', () => {
    const html = renderToString(<JsonLd data={{ title: '</script><b>' }} />)
    // The injected "<" inside the JSON payload is replaced with \u003c.
    expect(html).toContain('\\u003c/script')
    expect(html).toContain('\\u003cb')
    // Make sure the raw sequence that would close the outer <script> isn't present
    // inside the payload (the trailing </script> of the tag itself is still there).
    const payload = html.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '')
    expect(payload).not.toContain('</script>')
    expect(payload).not.toContain('<b>')
  })

  it('drops undefined values in JSON.stringify', () => {
    const html = renderToString(
      <JsonLd data={{ keep: 'yes', drop: undefined as unknown as string }} />,
    )
    expect(html).toContain('"keep":"yes"')
    expect(html).not.toContain('drop')
  })

  it('emits a script tag with application/ld+json type', () => {
    const html = renderToString(<JsonLd data={{ name: 'Unbox' }} />)
    expect(html).toMatch(/<script[^>]*type="application\/ld\+json"/)
  })
})
