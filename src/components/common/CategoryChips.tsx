import React from 'react'
import Link from 'next/link'
import type { PublicCategoryWithCounts } from '@/types/api'

type Props = {
    categories : PublicCategoryWithCounts[]
    active? : string
    basePath : string
}

const CategoryChips = ({ categories,active,basePath }: Props) => {
    const chip = 'px-3 py-1.5 text-xs font-heading uppercase tracking-wider border'
  return (
    <nav aria-label='Filter by topic' className='flex flex-wrap gap-2'>
        <Link
            href={basePath}
            aria-current={!active ? 'true' : undefined}
            className={`${chip} ${!active ? 'bg-violet border-violet text-white' : 'border-white/40 text-white hover:border-white'}`}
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
                            : { borderColor: c.color_hex, color: '#ffffff' }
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
