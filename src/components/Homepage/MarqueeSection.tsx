import React from 'react'
import type { PublicCategory } from '@/types/api'

type Props = {
    categories : PublicCategory[]
}

function Pill({ name,color }: {name:string,color:string}) {
    return (
        <div
          className="flex items-center gap-2  pl-3 pr-5  shrink-0"
          style={{ clipPath: 'polygon(0 0, 100% 0, 94% 100%, 0 100%)' }}
        >
            <svg width="15" height="15" viewBox="0 0 10 10" aria-hidden="true" style={{color:color}}>
                <path d="M0 1h10L5 9z" fill="currentColor" />
            </svg>
            <span className="font-heading text-sm uppercase text-white tracking-wider whitespace-nowrap">
                {name}
            </span>
        </div>
    )
}

function Row({ categories }:Props) {
    return (
        <div className="flex shrink-0 items-center gap-6 pr-6">
            {categories.map((i, index) => (
                <Pill key={index} name={i.name} color={i.color_hex} />
            ))}
        </div>
    )
}

function MarqueeSection({categories}:Props) {
  return (
    <div className='bg-black py-4 border-y-4 border-volt overflow-hidden'>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state-paused]">
        <Row categories={categories}/>
        <Row categories={categories}/>
      </div>
    </div>
  )
}

export default MarqueeSection
