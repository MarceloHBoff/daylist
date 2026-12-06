import Image from 'next/image'

import { ImageIcon } from '@/components/Icons'

type ShoppingThumbProps = {
  src: string | null
  alt: string
  className: string
  iconSize?: number
}

export default function ShoppingThumb({
  src,
  alt,
  className,
  iconSize = 28
}: ShoppingThumbProps) {
  return (
    <div
      className={`relative flex flex-shrink-0 items-center justify-center overflow-hidden border border-neutral-800 bg-neutral-900 text-neutral-600 ${className}`}
    >
      {src ? (
        <Image src={src} alt={alt} fill unoptimized className="object-cover" />
      ) : (
        <ImageIcon size={iconSize} strokeWidth={1.6} />
      )}
    </div>
  )
}
