export function formatDuration(value:string | null) : string | null {
    if (!value) return null
    const total = Math.round(Number.parseFloat(value))
    if (!Number.isFinite(total)) return null
    const m = Math.floor(total/60)
    const s = String(total % 60).padStart(2,'0')
    return `${m}:${s}`
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const min = Math.floor(diff / 60_000)
  if (min < 1) return 'just now'
  if (min < 60) return `${min} min ago`
  const h = Math.floor(min / 60)
  if (h < 24) return `${h} h ago`
  const d = Math.floor(h / 24)
  if (d < 7) return `${d} d ago`
  return new Date(iso).toLocaleDateString('en-NZ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Pacific/Auckland',
  })
}


export function formatDate(iso:string): string {
    return new Date(iso).toLocaleDateString('en-NZ' , {
        day : 'numeric',
        month : 'short',
        year : 'numeric',
        timeZone: 'Pacific/Auckland',
    })
}


/** "3 videos · 1 blog"; leaves out a zero count. */
export function formatCounts(videos: number, blogs: number): string {
  const parts: string[] = []
  if (videos) parts.push(`${videos} ${videos === 1 ? 'video' : 'videos'}`)
  if (blogs) parts.push(`${blogs} ${blogs === 1 ? 'blog' : 'blogs'}`)
  return parts.join(' · ')
}


/** "20.29" → "PT0M20S" (ISO 8601, for structured data). */
export function isoDuration(value: string | null): string | undefined {
  if (!value) return undefined
  const total = Math.round(Number.parseFloat(value))
  if (!Number.isFinite(total) || total <= 0) return undefined
  return `PT${Math.floor(total / 60)}M${total % 60}S`
}