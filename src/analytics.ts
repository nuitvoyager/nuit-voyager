// Google Analytics. Only visits to the real website are counted, not local previews.
import { useEffect } from 'react'
import type { Project } from './App'

const TAG_ID = 'GTM-P9KJBRTN' // the Google tag, which loads Analytics
const GA_ID = 'G-3XJ20TPGCG' // the Analytics property it reports to
const SITE = 'www.nuitvoyager.com'

// Privacy law here asks for permission before analytics cookies are used. The site
// has no cookie banner, so Google sets none for visitors in these countries.
const NO_COOKIES = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT',
  'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH',
]

declare global {
  interface Window { dataLayer?: unknown[] }
}

const enabled = window.location.hostname === SITE

// Google's tag reads the raw `arguments` object, so this can't be an arrow function.
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer!.push(arguments)
}

export function startAnalytics() {
  if (!enabled) return
  window.dataLayer = window.dataLayer ?? []
  const noAds = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }
  gtag('consent', 'default', { ...noAds, analytics_storage: 'granted' })
  gtag('consent', 'default', { ...noAds, analytics_storage: 'denied', region: NO_COOKIES })
  // No gtag('config') here: this tag starts by itself and counts the visit, so
  // adding one could count every visit twice.
  gtag('js', new Date())

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`
  document.head.appendChild(script)
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// The site is a single page, so each opened project is reported as a page of its
// own. That makes it show up by name in Analytics under "Pages and screens".
export function trackProject(galaxy: string, project: Project) {
  if (!enabled) return
  gtag('event', 'page_view', {
    send_to: GA_ID,
    page_title: `${galaxy}: ${project.title}`,
    page_location: `https://${SITE}/${slug(galaxy)}/${slug(project.title)}`,
  })
}

export function useTrackProject(galaxy: string, project: Project | null) {
  useEffect(() => { if (project) trackProject(galaxy, project) }, [project])
}

export function trackEvent(name: 'watch_film' | 'read_novel', project: Project) {
  if (enabled) gtag('event', name, { send_to: GA_ID, project: project.title })
}
