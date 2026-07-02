import { useEffect, useRef, useState } from 'react'

const EMBED_API =
  'https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js'

let embedApiPromise: Promise<void> | null = null

function loadEmbedApi(): Promise<void> {
  if (!embedApiPromise) {
    embedApiPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.type = 'module'
      script.src = EMBED_API
      script.onload = () => resolve()
      script.onerror = () => reject(new Error('Failed to load Tableau embed API'))
      document.head.appendChild(script)
    })
  }
  return embedApiPromise
}

interface Props {
  url: string
  title: string
}

/**
 * Embeds a Tableau Public dashboard via the (free) Tableau Embedding API v3
 * <tableau-viz> web component. Falls back to a plain link if the script is
 * blocked or fails to load.
 */
export default function TableauViz({ url, title }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    loadEmbedApi()
      .then(() => {
        if (cancelled || !containerRef.current) return
        const viz = document.createElement('tableau-viz')
        viz.setAttribute('src', url)
        viz.setAttribute('toolbar', 'bottom')
        viz.setAttribute('hide-tabs', '')
        viz.style.width = '100%'
        viz.style.minHeight = '650px'
        containerRef.current.replaceChildren(viz)
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })
    return () => {
      cancelled = true
    }
  }, [url])

  if (failed) {
    return (
      <div className="viz-fallback">
        <p>The interactive dashboard couldn’t be loaded here.</p>
        <a href={url} target="_blank" rel="noreferrer">
          View “{title}” on Tableau Public →
        </a>
      </div>
    )
  }

  return (
    <div ref={containerRef}>
      <div className="viz-fallback">Loading “{title}”…</div>
    </div>
  )
}
