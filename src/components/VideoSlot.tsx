import { Play } from 'lucide-react'
import { useState } from 'react'
import { CONFIG } from '../config'
import { track } from '../lib/analytics'
import { Photo } from './Photo'

function toEmbedUrl(url: string) {
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes('youtube.com')) return `https://www.youtube-nocookie.com/embed/${parsed.searchParams.get('v') || ''}?rel=0&autoplay=1`
    if (parsed.hostname.includes('youtu.be')) return `https://www.youtube-nocookie.com/embed${parsed.pathname}?rel=0&autoplay=1`
    if (parsed.hostname.includes('vimeo.com')) return `https://player.vimeo.com/video${parsed.pathname}?autoplay=1`
  } catch { /* a local file path is not an absolute URL */ }
  return ''
}

/** Nothing from the video downloads until someone presses play. */
export function VideoSlot({ playing, onPlay }: { playing: boolean; onPlay: () => void }) {
  const [failed, setFailed] = useState(false)
  const url = CONFIG.site.promotionalVideoUrl
  const embed = toEmbedUrl(url)
  const start = () => { setFailed(false); onPlay() }

  if (playing && !failed) return (
    <div className="video">
      {embed
        ? <iframe title="SightFlow video" src={embed} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen onLoad={() => track('video_play')} />
        : <video src={url} preload="none" controls autoPlay playsInline ref={(node) => node?.focus({ preventScroll: true })} onPlay={(event) => { if (event.currentTarget.currentTime < 1) track('video_play') }} onError={() => setFailed(true)} />}
    </div>
  )
  return (
    <div className="video">
      <Photo name="fitting-glasses" sizes="(max-width: 1300px) 100vw, 1240px" decorative />
      <button type="button" onClick={start}>
        <span><Play size={22} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />{failed ? 'The video did not load. Try again' : 'Watch the video'}{!failed && CONFIG.site.promotionalVideoLength && <small>{CONFIG.site.promotionalVideoLength}</small>}</span>
      </button>
    </div>
  )
}
