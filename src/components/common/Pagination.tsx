import Link from "next/link"

type Props = {
    basePath : string
    page : number
    totalPages : number
    params?: Record<string, string | undefined>
    tone ? : 'dark' | 'light'
}

function buildHref(basePath: string, params: Props['params'], page: number) {
  const sp = new URLSearchParams()
  for (const [key, value] of Object.entries(params ?? {})) {
    if (value) sp.set(key, value)
  }
  if (page > 1) sp.set('page', String(page))
  const qs = sp.toString()
  return qs ? `${basePath}?${qs}` : basePath
}

const Pagination = ({ basePath,page,totalPages,params,tone }:Props) => {
    if (totalPages <= 1) return null

    const button = 'bg-violet px-5 py-2.5 font-heading uppercase tracking-wider text-white text-sm'
    const label = tone === 'light' ? 'text-ink/60' : 'text-soft'

  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-4 pt-4">
        {page > 1 ? (
            <Link href={buildHref(basePath,params,page-1)} className={`${button} hover:bg-violet-deep`}>
                Prev
            </Link>
        ) : (
            <span className={`${button} opacity-40`} aria-disabled="true">Prev</span>
        )}

        <span className="text-soft text-sm">Page {page} of {totalPages}</span>

        {page < totalPages ? (
            <Link href={buildHref(basePath,params,page+1)} className={`${button} hover:bg-violet-deep`}>
                Next
            </Link>
        ):(
            <span className={`${button} opacity-40`} aria-disabled="true">Next</span>
        )}
      
    </nav>
  )
}

export default Pagination
