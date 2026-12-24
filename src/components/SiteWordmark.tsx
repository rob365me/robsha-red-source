import { cn } from '@/lib/utils'

/**
 * Shows the address so that it reads "Rob Shared". The gap is styling, not a
 * space, so copied text is still the address. Give the surrounding link its
 * accessible name.
 */
export function SiteWordmark({ className }: { className?: string }) {
  return (
    <span className={cn('font-wordmark font-normal tracking-tight whitespace-nowrap', className)}>
      <span className="mr-[0.1em] font-bold">Rob</span>
      Sha
      <span className="-mx-[0.02em] text-[0.75em] font-bold text-muted-foreground">.</span>
      red
    </span>
  )
}
