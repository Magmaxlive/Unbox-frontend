import { timingSafeEqual } from 'node:crypto'
import { revalidatePath, revalidateTag } from 'next/cache'
import { NextResponse, type NextRequest } from 'next/server'

type PagePath = { path: string; type?: 'page' | 'layout' }

// Each tag also refreshes the pages that show that kind of data.
const TAG_PATHS: Record<string, PagePath[]> = {
  home: [{ path: '/' }],
  videos: [{ path: '/videos' }, { path: '/videos/[slug]', type: 'page' }],
  blogs: [{ path: '/blogs' }, { path: '/blogs/[slug]', type: 'page' }],
  categories: [{ path: '/topics/[slug]', type: 'page' }],
  sitemap: [],
}

function matches(sent: string, secret: string) {
  const a = Buffer.from(sent)
  const b = Buffer.from(secret)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret) {
    return NextResponse.json({ ok: false, error: 'Not configured' }, { status: 503 })
  }

  const sent = request.headers.get('x-revalidate-secret') ?? ''
  if (!matches(sent, secret)) {
    console.warn('[revalidate] rejected: wrong or missing secret')
    return NextResponse.json({ ok: false }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 })
  }

  const raw = (body as { tags?: unknown })?.tags
  const tags = Array.isArray(raw)
    ? raw.filter((t): t is string => typeof t === 'string' && t in TAG_PATHS)
    : []

  if (tags.length === 0) {
    return NextResponse.json({ ok: false, error: 'No valid tags' }, { status: 400 })
  }

  const paths = new Map<string, PagePath>()
  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 })
    for (const p of TAG_PATHS[tag]) paths.set(`${p.path}:${p.type ?? ''}`, p)
  }
  for (const p of paths.values()) revalidatePath(p.path, p.type)

//   console.log('[revalidate]', tags.join(', '))
  return NextResponse.json({ ok: true, revalidated: tags, paths: [...paths.values()].map((p) => p.path) })
}