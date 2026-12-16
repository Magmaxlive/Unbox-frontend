import React from 'react'
import SectionHeading from '../common/SectionHeading'
import TopicsCard from '../common/TopicsCard'
import type { PublicCategoryWithCounts } from '@/types/api'

type Props = {
  categories: PublicCategoryWithCounts[]
}

function countsLine(c: PublicCategoryWithCounts) {
  const parts = []
  if (c.video_count) parts.push(`${c.video_count} ${c.video_count === 1 ? 'video' : 'videos'}`)
  if (c.blog_count) parts.push(`${c.blog_count} ${c.blog_count === 1 ? 'blog' : 'blogs'}`)
  return parts.join(' · ')
}

function TopicsSection({ categories }: Props) {
  return (
    <div className='bg-white px-8 py-20 scroll-mt-25' id='topics'>
      <div className="flex flex-col gap-10 max-w-7xl mx-auto">
        <SectionHeading eyebrow='topics' main={<>Pick your <br/> <span className='text-gray-800'>colour.</span></>} eyebrowBg='bg-black' eyebrowColor='text-white'
        description="Every story carries its topic colour, so you know what you're opening before it plays." />

        <div className="grid grid-cols-1 md:grid-cols-2 tablet:grid-cols-4">
            {categories.map((c) => (
                <TopicsCard
                    key={c.slug}
                    eyebrow={c.color_name || 'Topic'}
                    title={c.name}
                    description={c.description || countsLine(c) || 'New stories coming soon.'}
                    bgColor={c.color_hex}
                    eyebrowColor={c.text_color_hex}
                    titleColor={c.text_color_hex}
                    descriptionColor={c.text_color_hex}
                    link={`/topics/${c.slug}`}
                />
            ))}

            {/* fixed call-to-action card, not a category */}
            {/* <TopicsCard
                eyebrow="YOUR COLOUR"
                title="UNTOLD"
                description="The story nobody's covering yet. Send it in."
                bgColor="#111111"
                eyebrowColor="#FFFF00"
                titleColor="#FFFF00"
                descriptionColor="#FFFFFF"
            /> */}
        </div>
      </div>
    </div>
  )
}

export default TopicsSection