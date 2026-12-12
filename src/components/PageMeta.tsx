import { useEffect } from 'react'
import { CONFIG } from '../config'

export function PageMeta({ title, description, schema }: { title: string; description: string; schema?: Record<string, unknown> }) {
  useEffect(() => {
    document.title = title
    const meta = document.querySelector('meta[name="description"]') || document.createElement('meta')
    meta.setAttribute('name', 'description'); meta.setAttribute('content', description); document.head.appendChild(meta)
    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement('link')
    canonical.setAttribute('rel', 'canonical'); canonical.setAttribute('href', `${CONFIG.site.url}${window.location.pathname}`); document.head.appendChild(canonical)
    let script = document.querySelector('script[data-page-schema]') as HTMLScriptElement | null
    if (schema) { if (!script) { script = document.createElement('script'); script.dataset.pageSchema = 'true'; script.type = 'application/ld+json'; document.head.appendChild(script) } script.textContent = JSON.stringify(schema) }
    return () => { script?.remove() }
  }, [title, description, schema])
  return null
}
