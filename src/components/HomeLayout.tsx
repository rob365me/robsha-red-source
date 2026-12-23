import { SiGithub, SiTelegram, SiX } from '@icons-pack/react-simple-icons'
import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { APP_CONFIG } from '#shared/config/app'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const FOOTER_LINK_CLASS =
  'rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

export function HomeLayout({ children }: { children: ReactNode }) {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-svh flex-col overflow-x-clip bg-background text-foreground">
      <a
        href="#main-content"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-md bg-background px-4 py-2 text-sm font-medium shadow-lg focus:translate-y-0 focus-visible:ring-2 focus-visible:ring-ring"
      >
        {t('layouts.links.skip_to_content')}
      </a>

      <header className="sticky top-0 z-20 border-b bg-background/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              title={APP_CONFIG.title}
              aria-label={t('layouts.links.home_aria_label')}
              className="flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full">
                <img
                  src="/sink.png"
                  alt={`${APP_CONFIG.title} Logo`}
                  width={28}
                  height={28}
                  className="size-full rounded-full"
                />
              </span>
              <span className="text-sm font-semibold tracking-tight">{APP_CONFIG.title}</span>
            </Link>

            <Separator
              orientation="vertical"
              className="hidden h-4 sm:block data-vertical:self-center"
            />
            {/*<span className="hidden truncate text-xs text-muted-foreground sm:block">*/}
            {/*  {t('sidebar.subtitle')}*/}
            {/*</span>*/}
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
        {children}
      </main>

      <footer className="border-t bg-sidebar/50 py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 sm:flex-row sm:justify-between sm:px-6">
          <p
            lang="en"
            className="text-center text-xs text-pretty text-muted-foreground sm:text-left"
          >
            This site runs a modified version (2026) of{' '}
            <a
              href={APP_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className={FOOTER_LINK_CLASS}
            >
              Sink
            </a>
            , © miantiao-me. It comes with no warranty, and you may share it under the{' '}
            <a
              href="https://www.gnu.org/licenses/agpl-3.0.html"
              target="_blank"
              rel="noopener noreferrer license"
              className={FOOTER_LINK_CLASS}
            >
              GNU AGPL v3
            </a>
            .{' '}
            <a
              href={APP_CONFIG.source}
              target="_blank"
              rel="noopener noreferrer"
              className={FOOTER_LINK_CLASS}
            >
              Source code
            </a>
          </p>

          <nav
            aria-label={t('layouts.links.resources_aria_label')}
            className="flex flex-wrap justify-center gap-1"
          >
            {APP_CONFIG.twitter ? (
              <Button
                variant="ghost"
                size="icon-sm"
                nativeButton={false}
                render={
                  <a
                    href={APP_CONFIG.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t('layouts.footer.social.twitter')}
                    aria-label={t('layouts.footer.social.twitter')}
                  />
                }
              >
                <SiX aria-hidden="true" />
              </Button>
            ) : null}
            {APP_CONFIG.telegram ? (
              <Button
                variant="ghost"
                size="icon-sm"
                nativeButton={false}
                render={
                  <a
                    href={APP_CONFIG.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t('layouts.footer.social.telegram')}
                    aria-label={t('layouts.footer.social.telegram')}
                  />
                }
              >
                <SiTelegram aria-hidden="true" />
              </Button>
            ) : null}
            {APP_CONFIG.github ? (
              <Button
                variant="ghost"
                size="icon-sm"
                nativeButton={false}
                render={
                  <a
                    href={APP_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={t('layouts.footer.social.github')}
                    aria-label={t('layouts.footer.social.github')}
                  />
                }
              >
                <SiGithub aria-hidden="true" />
              </Button>
            ) : null}
          </nav>
        </div>
      </footer>
    </div>
  )
}
