import { useEffect } from 'react'

const SITE_NAME = 'I-Care Services ICC'
const DEFAULT_TITLE = 'I-Care Services ICC — Community Support'
const DEFAULT_DESC =
  'I-Care Services ICC is a community hub offering free, confidential, specialist support across health, mental wellbeing, housing, welfare, and family services.'
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&auto=format'

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/**
 * SEO — updates document title and meta tags per page (client-side).
 * Renders nothing.
 */
export default function SEO({ title, description, image }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
    const desc = description || DEFAULT_DESC
    const img = image || DEFAULT_IMAGE

    document.title = fullTitle

    upsertMeta('name', 'description', desc)

    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', desc)
    upsertMeta('property', 'og:image', img)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', desc)
    upsertMeta('name', 'twitter:image', img)
  }, [title, description, image])

  return null
}
