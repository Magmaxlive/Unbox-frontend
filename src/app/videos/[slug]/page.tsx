import Link from 'next/link'
import type { ReactNode } from 'react'
import VideoCard from '@/components/common/VideoCard'
import VideoPlayer from '@/components/videos/VideoPlayer'
import { orNotFound, publicFetch } from '@/lib/api'
import { formatDate, formatDuration,isoDuration } from '@/lib/format'
import type { PublicVideoDetail } from '@/types/api'
import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { getVideo } from '@/lib/data'
import { DEFAULT_OG_IMAGE,SITE_NAME,absoluteUrl } from '@/lib/site'
import { seoFields } from '@/lib/seo'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { video } = await getVideo(slug)
  const s = seoFields({
    title: video.title,
    description: video.summary || video.title,
    path: `/videos/${slug}`,
    image: video.thumbnail?.url,
  })
  return {
    title: s.title,
    description: s.description,
    alternates: s.alternates,
    twitter: s.twitter,
    openGraph: { type: 'video.other', ...s.og },
  }
}

type Props = {
  params: Promise<{ slug: string }>
}

function Facts({ video, className = '' }: { video: PublicVideoDetail; className?: string }) {
  const length = formatDuration(video.duration)

  const rows: { label: string; value: ReactNode }[] = [
    { label: 'Contributor', value: video.contributor_name },
    { label: 'Published', value: formatDate(video.published_at) },
  ]
  if (length) {
    rows.push({ label: 'Length', value: length })
  } else if (video.provider) {
    rows.push({ label: 'Platform', value: <span className="capitalize">{video.provider}</span> })
  }

  return (
    <dl className={`grid gap-5 ${className}`}>
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="font-heading text-[11px] uppercase tracking-widest text-soft/70">
            {row.label}
          </dt>
          <dd className="mt-1 text-white">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden bg-black shadow-2xl shadow-black/60 ring-1 ring-white/10">
      {children}
    </div>
  )
}

export default async function VideoPage({ params }: Props) {
  const { slug } = await params
  const { video, related } = await getVideo(slug)

  const { category } = video
  const categoryHref = category
    ? `/videos?category=${encodeURIComponent(category.slug)}`
    : '/videos'

  const back = (
    <Link
      href="/videos"
      className="group inline-flex w-fit items-center gap-2 text-sm text-soft hover:text-white"
    >
      <span aria-hidden className="transition-transform group-hover:-translate-x-1">←</span>
      All videos
    </Link>
  )

  const heading = (
    <div className="flex flex-col gap-5">
      {category && (
        <Link
          href={categoryHref}
          className="w-fit px-2.5 py-1 font-heading text-xs uppercase tracking-wider"
          style={{ backgroundColor: category.color_hex, color: category.text_color_hex }}
        >
          {category.name}
        </Link>
      )}
      <h1 className="font-heading text-2xl uppercase leading-tight text-white md:text-4xl">
        {video.title}
      </h1>
    </div>
  )

  const body = video.description ? (
    <p className="max-w-prose whitespace-pre-line text-lg leading-relaxed text-white/85">
      {video.description}
    </p>
  ) : null

  return (
    <div className="min-h-screen bg-ink px-8 py-12">
            <JsonLd
              data={{
                '@context': 'https://schema.org',
                '@type': 'VideoObject',
                name: video.title,
                description: video.description || video.summary || video.title,
                // required for video rich results: the site image if it has none
                thumbnailUrl: [video.thumbnail?.url ?? absoluteUrl(DEFAULT_OG_IMAGE)],
                uploadDate: video.published_at,
                duration: isoDuration(video.duration),
                contentUrl: video.player?.type === 'file' ? video.player.mp4_url : undefined,
                embedUrl: video.player?.type === 'embed' ? video.player.url : undefined,
                url: absoluteUrl(`/videos/${slug}`),
                author: { '@type': 'Person', name: video.contributor_name },
                publisher: { '@type': 'Organization', name: SITE_NAME },
              }}
            />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16">
        {video.is_vertical ? (
          // vertical: player at phone width, details beside it on large screens
          <div className="flex flex-col gap-8">
            {back}
            <div className="grid gap-12 lg:grid-cols-[24rem_minmax(0,1fr)] lg:items-start">
              <div className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:mx-0">
                <Frame>
                  <VideoPlayer video={video} />
                </Frame>
              </div>

              <div className="flex flex-col gap-8">
                {heading}
                {body}
                <Facts
                  video={video}
                  className="max-w-xl grid-cols-2 border-t border-white/10 pt-6 sm:grid-cols-3"
                />
              </div>
            </div>
          </div>
        ) : (
          // horizontal: wide player, text and facts below
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
            {back}
            <Frame>
              <VideoPlayer video={video} />
            </Frame>
            <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_14rem]">
              <div className="flex flex-col gap-6">
                {heading}
                {body}
              </div>
              <Facts
                video={video}
                className="content-start border-t border-white/10 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0"
              />
            </div>
          </div>
        )}

        {related.length > 0 && (
          <section className="flex w-full flex-col gap-6 border-t border-white/10 pt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-heading text-2xl uppercase text-white md:text-3xl">
                More <span className="text-volt">like this</span>
              </h2>
              <Link href={categoryHref} className="text-sm text-soft hover:text-white">
                See all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 lg:grid-cols-4">
              {related.slice(0, 4).map((v) => (
                <VideoCard key={v.slug} video={v} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}