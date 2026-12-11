import { error } from "console";
import { timingSafeEqual } from "crypto";
import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

// only these may be expired . they match the tags used by the fetches in src/lib.
const ALLOWED_TAGS = new Set(['home','videos','blogs','categories','sitemap'])

function matches(sent: string, secret: string){
    const a = Buffer.from(sent)
    const b = Buffer.from(secret)
    return a.length === b.length && timingSafeEqual(a,b)
}

export async function POST(request:NextRequest) {
    const secret = process.env.REVALIDATE_SECRET
    if (!secret) {
        return NextResponse.json({ ok:false,error:'Not configured' }, { status:503 })
    }

    const sent = request.headers.get('x-revalidate-secret') ?? ''
    if (!matches(sent, secret)){
        return NextResponse.json({ ok:false }, {status:401})
    }

    let body: unknown
    try {
        body = await request.json()
    } catch {
        return NextResponse.json({ ok:false, error: 'Invalid JSON' }, { status:400 })
    }

    const raw = (body as { tags?: unknown })?.tags
    const tags = Array.isArray(raw)
        ? raw.filter((t): t is string => typeof t === 'string' && ALLOWED_TAGS.has(t))
        : []

    if (tags.length === 0) {
        return NextResponse.json({ ok: false, error: 'No valid tags' }, { status: 400 })
    }

    for (const tag of tags) revalidateTag(tag, { expire: 0 })

    return NextResponse.json({ ok: true, revalidated: tags })
}