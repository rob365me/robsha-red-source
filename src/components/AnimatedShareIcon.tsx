import { Share2 } from 'lucide-react'
import { useId } from 'react'

import { cn } from '@/lib/utils'

const RAINBOW_COLORS = [
  '#ff3b30',
  '#ff9500',
  '#ffe600',
  '#34d158',
  '#2f9bff',
  '#b557ff',
  '#ff3b30', // Same as the first color, so the loop has no visible seam.
]

interface AnimatedShareIconProps {
  effect: 'rainbow' | 'cylon'
  className?: string
}

/**
 * Decorative: give the surrounding button or link its accessible name.
 *
 * Only the colors inside the icon change, so it keeps running under reduced
 * motion. The important values outrank the global rule that stops animations.
 */
export function AnimatedShareIcon({ effect, className }: AnimatedShareIconProps) {
  const id = useId()
  const maskId = `${id}-mask`
  const gradientId = `${id}-gradient`

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn(
        'size-6 overflow-visible',
        effect === 'cylon' && 'drop-shadow-[0_0_2px_#ff1a1a]',
        className,
      )}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <Share2 size={24} color="white" />
        </mask>
        {effect === 'rainbow' ? (
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2="24"
            y1="0"
            y2="0"
            spreadMethod="repeat"
          >
            {RAINBOW_COLORS.map((color, index) => (
              <stop
                key={`${color}-${index}`}
                offset={index / (RAINBOW_COLORS.length - 1)}
                stopColor={color}
              />
            ))}
          </linearGradient>
        ) : (
          <radialGradient id={gradientId}>
            <stop offset="0" stopColor="#fff0e8" />
            <stop offset="0.18" stopColor="#ff4a3d" />
            <stop offset="0.5" stopColor="#ff0000" />
            <stop offset="1" stopColor="#ff0000" stopOpacity="0" />
          </radialGradient>
        )}
      </defs>
      <g mask={`url(#${maskId})`}>
        {effect === 'rainbow' ? (
          <rect
            x="-24"
            width="48"
            height="24"
            fill={`url(#${gradientId})`}
            className="animate-share-rainbow [animation-duration:2.4s]! [animation-iteration-count:infinite]!"
          />
        ) : (
          <>
            <rect width="24" height="24" fill="#4d0808" />
            <ellipse
              cx="12"
              cy="12"
              rx="8"
              ry="22"
              fill={`url(#${gradientId})`}
              className="animate-share-cylon [animation-duration:1.1s]! [animation-iteration-count:infinite]!"
            />
          </>
        )}
      </g>
    </svg>
  )
}
