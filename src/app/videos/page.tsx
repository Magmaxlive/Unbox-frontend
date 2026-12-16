import SectionHeading from "@/components/common/SectionHeading"
import VideoCard from "@/components/common/VideoCard"
import CategoryChips from "@/components/common/CategoryChips"
import Pagination from "@/components/common/Pagination"
import { publicFetch,orNotFound } from "@/lib/api"
import type { Metadata } from "next"
import { seoFields } from "@/lib/seo"
import { 
    PAGE_SIZE,
    type Paginated, 
    type PublicCategoryWithCounts,
    type PublicVideo
} from "@/types/api"

const s = seoFields({
    title : 'Videos',
    description : 'The latest videos from our contributors accross New Zealand.',
    path : '/videos'
})

export const metadata : Metadata = {
    title : s.title,
    description : s.description,
    alternates : s.alternates,
    twitter : s.twitter,
    openGraph : { type : 'website', ...s.og }
}

type Props = {
    searchParams : Promise<Record<string,string | string[] | undefined>>
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

async function page({searchParams}: Props) {
    const sp = await searchParams
    const category = first(sp.category)
    const page = Math.max(1,Number.parseInt(first(sp.page) ?? '1',10) || 1)

    const query = new URLSearchParams({ page : String(page) })
    if (category) query.set('category',category)

    const [data,categories] = await Promise.all([
        publicFetch<Paginated<PublicVideo>>(`videos/?${query}`,{ tags:['videos'] }).catch(orNotFound),
        publicFetch<PublicCategoryWithCounts[]>('categories/',{ tags : ['categories'] }),
    ])

    const totalPages = Math.max(1,Math.ceil(data.count/PAGE_SIZE))

  return (
    <div className="bg-ink px-8 py-20 min-h-screen">
        <div className="flex flex-col w-full max-w-7xl mx-auto gap-8">
            <SectionHeading
                eyebrow="Videos"
                eyebrowBg="bg-volt"
                main={
                    <div className="text-white">
                        Every <span className="text-volt">story.</span>
                    </div>
                }
                description="The latest videos from our contributors across New Zealand."
                paraColor="text-soft"
            />

            <CategoryChips
                categories={categories.filter((c)=>c.video_count > 0)}
                active={category}
                basePath="/videos"
            />

            {data.results.length === 0 ? (
                <p className="text-soft text-center py-10">No videos here yet. Check back soon.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {data.results.map((video)=>(
                        <VideoCard key={video.slug} video={video} />
                    ))}
                </div>
            )}

            <Pagination
                basePath="/videos"
                page={page}
                totalPages={totalPages}
                params={{category}}
            />

        </div>
      
    </div>
  )
}

export default page
