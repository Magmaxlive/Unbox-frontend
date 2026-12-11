export const SITE_NAME = 'Unbox'
export const SITE_DESCRIPTION = 
'Video-first stories from across New Zealand. Break open what matters.'

export const SITE_URL  = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, '')

export const DEFAULT_OG_IMAGE = '/images/logo.png'

export const INDEXING_ALLOWED = process.env.ALLOW_INDEXING === 'true'

export const absoluteUrl = (path: string) =>
    `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

export const DASHBOARD_URL = (process.env.NEXT_PUBLIC_DASHBOARD_URL ?? 'http://localhost:5173').replace(/\/$/, '')