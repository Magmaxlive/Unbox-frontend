import React from 'react'
import SectionHeading from '../common/SectionHeading'
import StoryCard from '../common/StoryCard';
import BlogCard from '../common/BlogCard';
import type { PublicBlog } from '@/types/api';
import Link from 'next/link';

type Props = {
  blogs : PublicBlog[]
}


function StoriesSection({blogs}:Props) {
  if (blogs.length === 0) return null
  return (
    <div className='bg-white px-8 py-20 scroll-mt-25' id='blogs'>
        <div className="flex flex-col gap-8 max-w-7xl mx-auto">
            <SectionHeading
          eyebrow='Blogs'
          eyebrowBg='bg-cyan'
          main={
            <>
              Stories start <br/> with <span className='text-violet-deep'>people.</span>
            </>
          }
          description="When a minute isn't enough, our contributors go deeper."
        />

            <div className="grid grid-cols-1 md:grid-cols-2 tablet:grid-cols-3 gap-6">
                {blogs.map((blog)=>(
                    <BlogCard key={blog.slug} blog={blog}  />
                ))}
            </div>

                <Link
              href="/blogs"
              className="w-fit mt-2 bg-violet px-6 self-center py-3 font-heading uppercase tracking-wider text-white hover:bg-violet-deep"
            >
              See all blogs
            </Link>
        </div>
      
    </div>
  )
}

export default StoriesSection
