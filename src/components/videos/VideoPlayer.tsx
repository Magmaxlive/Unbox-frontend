import type { PublicVideoDetail } from '@/types/api'

function VideoPlayer({ video }: { video: PublicVideoDetail }) {
  const player = video.player

  if (!player) {
    return (
      <div className="flex aspect-video w-full items-center justify-center bg-white/10 text-sm text-soft">
        This video isn&apos;t available right now.
      </div>
    )
  }

  if (player.type === 'embed') {
    return (
      <div className={video.is_vertical ? 'aspect-[9/16] w-full' : 'aspect-video w-full'}>
        <iframe
          src={player.url}
          title={video.title}
          className="h-full w-full border-0"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    )
  }

  const ratio = player.width && player.height ? `${player.width} / ${player.height}` : '16 / 9'

  return (
    <video
      controls
      playsInline
      preload="metadata"
      src={player.mp4_url}
      poster={player.poster_url ?? undefined}
      className="w-full max-h-[80vh] bg-black"
      style={{ aspectRatio: ratio }}
    />
  )
}

export default VideoPlayer