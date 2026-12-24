import type { ReactNode } from 'react'

const LINE_COUNT = 160
/** Share of each line and gap pair that is black. */
const LINE_WIDTH = 0.37

/** Every line is its own tapered shape, which all browsers draw the same way. */
const SUNBURST_PATH = Array.from({ length: LINE_COUNT }, (_, index) => {
  const angle = (index / LINE_COUNT) * 2 * Math.PI
  const halfWidth = (LINE_WIDTH * Math.PI) / LINE_COUNT
  const corner = (cornerAngle: number) =>
    `${(1.5 * Math.cos(cornerAngle)).toFixed(3)} ${(1.5 * Math.sin(cornerAngle)).toFixed(3)}`
  return `M0 0L${corner(angle - halfWidth)}L${corner(angle + halfWidth)}Z`
}).join('')

/**
 * A still background of two identical sunbursts with their centers slightly
 * apart. Where the lines cross, they appear to form two rounded lobes.
 *
 * Children sit in the middle, on a dark patch that fades into the lines.
 */
export function HomeMoire({ children }: { children?: ReactNode }) {
  return (
    <div className="relative flex min-h-112 flex-1 items-center justify-center overflow-hidden">
      <div
        aria-hidden="true"
        className="[container-type:size] absolute inset-0 overflow-hidden bg-[#f3f1f0]"
      >
        {/* As wide as the area's diagonal, plus a margin, so the lines reach every corner. */}
        <svg
          viewBox="-1 -1 2 2"
          className="absolute top-1/2 left-1/2 size-[calc(hypot(100cqw,100cqh)*1.12)] max-w-none -translate-1/2"
        >
          <defs>
            <path id="home-sunburst" d={SUNBURST_PATH} fill="#0b0a0a" />
          </defs>
          <use href="#home-sunburst" x="-0.018" y="-0.038" />
          <use href="#home-sunburst" x="0.018" y="0.038" />
        </svg>
        <div className="absolute inset-0 bg-[radial-gradient(circle,#0b0a0a_6%,rgb(11_10_10/0.7)_10%,transparent_20%)]" />
      </div>

      <div className="relative isolate">
        <div
          aria-hidden="true"
          className="absolute -inset-x-24 -inset-y-28 -z-10 bg-[radial-gradient(closest-side,#0b0a0a_62%,transparent)] sm:-inset-x-40"
        />
        {children}
      </div>
    </div>
  )
}
