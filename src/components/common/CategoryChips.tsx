import Link from 'next/link'
import type { PublicCategoryWithCounts } from '@/types/api'

type Props = {
  categories: PublicCategoryWithCounts[]
  active?: string
  basePath: string
  tone?: 'dark' | 'light'
}

function CategoryChips({ categories, active, basePath, tone = 'dark' }: Props) {
  const light = tone === 'light'
  const chip = 'px-3 py-1.5 text-xs font-heading uppercase tracking-wider border'
  const allInactive = light
    ? 'border-ink/30 text-ink hover:border-ink'
    : 'border-white/40 text-white hover:border-white'

  return (
    <nav aria-label="Filter by topic" className="flex flex-wrap gap-2">
      <Link
        href={basePath}
        aria-current={!active ? 'true' : undefined}
        className={`${chip} ${!active ? 'bg-violet border-violet text-white' : allInactive}`}
      >
        All
      </Link>

      {categories.map((c) => {
        const isActive = c.slug === active
        return (
          <Link
            key={c.slug}
            href={`${basePath}?category=${encodeURIComponent(c.slug)}`}
            aria-current={isActive ? 'true' : undefined}
            className={chip}
            style={
              isActive
                ? { backgroundColor: c.color_hex, borderColor: c.color_hex, color: c.text_color_hex }
                : { borderColor: c.color_hex, color: light ? '#111111' : '#ffffff' }
            }
          >
            {c.name}
          </Link>
        )
      })}
    </nav>
  )
}

export default CategoryChips