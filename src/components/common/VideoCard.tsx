import React from 'react'
import Image from 'next/image'
import { categoryColors } from '@/data/CategoryColors'
import type { PublicVideo } from '@/types/api'
import { formatDuration, timeAgo } from '@/lib/format'
import Link from 'next/link'

type Props = {
    video : PublicVideo
}

function VideoCard({video}: Props) {
    const { category, thumbnail } = video
    const badge = formatDuration(video.duration) ?? video.provider
    console.log(category);
console.log(category?.color_hex);
console.log(category?.text_color_hex);
    return (
        <Link 
            href={`videos/${video.slug}`}
          className="group relative flex flex-col justify-between aspect-[9/16] p-4 bg-ink bg-cover bg-center overflow-hidden cursor-pointer"
          style={category ? { backgroundColor: category.color_hex } : undefined}
        >
            {thumbnail && (
                <Image
                  src={thumbnail.url}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

            {/* play button - visible on hover */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-black/40" />
                <Image
                  src="/images/unbox_icon.png"
                  alt="Play"
                  width={80}
                  height={80}
                  className="relative w-20 h-20 transition-transform duration-300 group-hover:scale-110"
                />
            </div>

             <div className="relative flex justify-between items-start gap-5">
                {category && (
                    <span
                      className="px-2 py-1 font-heading uppercase text-xs tracking-wider"
                      style={{ backgroundColor: category.color_hex, color: category.text_color_hex }}
                    >
                        {category.name}
                    </span>
                )}
                {badge && (
                    <span className="ml-auto text-white capitalize text-xs tabular-nums bg-ink/50 p-1">
                        {badge}
                    </span>
                )}
            </div>

            <div className="relative flex flex-col gap-2">
                <h3 className="text-white font-heading uppercase text-lg leading-tight">{video.title}</h3>
                <p className="text-white/70 text-xs">
                    {video.contributor_name} · {timeAgo(video.published_at)}
                </p>
            </div>
        </Link>
    )
}

export default VideoCard
