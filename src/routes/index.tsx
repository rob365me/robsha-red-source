import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

import { AnimatedShareIcon } from '@/components/AnimatedShareIcon'
import { HomeLayout } from '@/components/HomeLayout'
import { HomeMoire } from '@/components/HomeMoire'
import { SiteWordmark } from '@/components/SiteWordmark'
import { useRuntimeConfigStore } from '@/stores/useRuntimeConfigStore'

export const Route = createFileRoute('/')({
  ssr: true,
  component: HomePage,
})

function HomePage() {
  const homeURL = useRuntimeConfigStore((state) => state.config.homeURL)

  // Client-side SPA navigation back to `/` bypasses the Worker redirect check;
  // honor SINK_HOME_URL / NUXT_PUBLIC_HOME_URL once runtime config is loaded.
  useEffect(() => {
    if (homeURL && typeof window !== 'undefined') window.location.assign(homeURL)
  }, [homeURL])

  return (
    <HomeLayout showHeader={false}>
      <HomeMoire>
        <h1
          aria-label="Rob Shared"
          className="dark flex flex-col items-center gap-2.5 text-white sm:flex-row"
        >
          <AnimatedShareIcon effect="cylon" className="size-28 shrink-0 sm:size-36" />
          <SiteWordmark className="text-4xl sm:text-5xl" />
        </h1>
      </HomeMoire>
      {/*<HomeHero />*/}
      {/*<HomeStats />*/}
      {/*<HomeFeatures />*/}
      {/*<HomeTestimonials />*/}
      {/*<HomeCta />*/}
    </HomeLayout>
  )
}
