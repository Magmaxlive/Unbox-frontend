import React from 'react'
import SectionHeading from '../common/SectionHeading'
import VideoCard from '../common/VideoCard'
import { sample } from '@/data/DropSample'
import WeeksCard from '../common/WeeksCard'
import { PublicVideo } from '@/types/api'
import Link from 'next/link'

type Props = {
  videos : PublicVideo[]
}

function DropsSection( {videos} : Props) {
  return (
    <div className='bg-ink px-8 py-20 scroll-mt-25' id='drops'>
      <div className="flex flex-col max-w-7xl mx-auto gap-8">
        
            <SectionHeading eyebrow="Today's drops"
            eyebrowBg='bg-volt'
            main={
                <div className='text-white'>
                    Five stories.<br/>
                    <span className='text-volt'>Five minutes.</span>
                </div>
            }
            description=" Every upload runs one minute. Tap a story to start its clock. This lineup is a sample of the daily format."
            paraColor='text-soft'
             />
            
        

        {/* lg+ static grid */}
        {videos.length === 0 ? (
            <p className="text-soft py-10">New stories are on the way. Check back soon.</p>
        ) : (
            <>
            </>
        )}
        <div className="hidden lg:grid grid-cols-4 gap-5">
          {videos.map((video) => (
            <VideoCard key={video.slug} video={video} />
          ))}
        </div>

        {/* below lg - scrollable grid (looks like grid at rest) */}
         <div className="lg:hidden overflow-x-auto snap-x snap-mandatory">
              <div className="flex gap-5">
                {videos.map((video) => (
                  <div
                    key={video.slug}
                    className="snap-start shrink-0 w-full md:w-[calc((100%-2.5rem)/3)] tablet:w-[calc((100%-3.75rem)/4)]"
                  >
                    <VideoCard video={video} />
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/videos"
              className="w-fit mt-2 bg-violet text-sm self-center px-6 py-3 font-heading uppercase tracking-wider text-white hover:bg-violet-deep"
            >
              See all videos
            </Link>

        {/* <div className="flex justify-between md:flex-row flex-col gap-4">
          <p className="text-soft/80 text-sm">One drop a day, every day. Here's this week:</p>
          <WeeksCard/>
        </div> */}

      </div>
    </div>
  )
}

export default DropsSection
