export function formatDuration(value:string | null) : string | null {
    if (!value) return null
    const total = Math.round(Number.parseFloat(value))
    if (!Number.isFinite(total)) return null
    const m = Math.floor(total/60)
    const s = String(total % 60).padStart(2,'0')
    return `${m}:${s}`
}