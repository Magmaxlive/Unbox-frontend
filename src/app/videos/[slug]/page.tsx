import Link from "next/link"
import VideoCard from "@/components/common/VideoCard"
import VideoPlayer from "@/components/videos/VideoPlayer"
import { orNotFound,publicFetch } from "@/lib/api"
import { formatDate } from "@/lib/format"
import type { VideoDetailResponse } from "@/types/api"

type Props = {
    params : Promise<{ slug : string }>
}

async function page({params}:Props) {
    const {slug} = await params
    const {video,related} = await publicFetch<VideoDetailResponse>(
        `videos/${encodeURIComponent(slug)}/`,
        { tags : ['videos',`video:${slug}`] },
    ).catch(orNotFound)

    const {category} = video

  return (
    <div className="bg-ink px-8 py-12 min-h-screen">
        <div className="flex flex-col max-w-5xl mx-auto gap-8">
            <Link href='/videos' className="w-fit text-sm text-soft hover:text-white">
                ← All videos
            </Link>

            <div className={video.is_vertical ? 'mx-auto w-full max-w-sm' : 'w-full'}>
                <VideoPlayer video={video} />
            </div>

            <div className="flex flex-col gap-4">
                {category && (
                    <Link href={`/videos?category=${encodeURIComponent(category.slug)}`}
                    className="w-fit px-2 py-1 font-heading uppercase text-xs tracking-wider"
                    style={{ backgroundColor : category.color_hex , color : category.text_color_hex }}>
                        {category.name}
                    </Link>
                )}

                <h1 className="font-heading uppercase text-3xl md:text-4xl leading-tight text-white">
                    {video.title}
                </h1>

                <p className="text-sm text-soft">
                    {video.contributor_name}  .  {formatDate(video.published_at)}
                </p>

                {video.description && (
                    <p className="whitespace-pre-line text-white/90 leading-relaxed mt-3">
                        {video.description}
                    </p>
                )}

                {related.length > 0 && (
                    <div className="max-w-7xl mx-auto flex flex-col gap-6 mt-16">
                        <h2 className="font-heading uppercase text-2xl text-white">
                            more like this
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                            {related.map((v)=>(
                                <VideoCard key={v.slug} video={v} />
                            ))}
                        </div>
                    </div>
                )}

                
                
            </div>
        </div>
      
    </div>
  )
}

export default page
