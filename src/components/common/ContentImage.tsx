import Image from 'next/image'
import type { MediaImage } from '@/types/api'

type Props = {
  image: MediaImage | null
  alt: string
  sizes: string
  className?: string
  preload?: boolean
}

/**
 * A blog cover or video thumbnail, or the Unbox placeholder when there's none
 * (an admin or the author deleted the image, so a published item can have
 * no image for a while). Fills its positioned parent, like next/image `fill`.
 */
function ContentImage({ image, alt, sizes, className = 'object-cover', preload = false }: Props) {
  if (!image?.url) return <ImagePlaceholder />

  return <Image src={image.url} alt={alt} fill sizes={sizes} preload={preload} className={className} />
}

export function ImagePlaceholder() {
  return (
    <div aria-hidden className="absolute inset-0 flex items-center justify-center bg-ink">
      <Image
        src="/images/unbox_icon.png"
        alt=""
        width={96}
        height={96}
        className="h-auto w-1/4 max-w-24 opacity-25"
      />
    </div>
  )
}

export default ContentImage
