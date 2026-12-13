import { media } from '../lib/media'

const PHOTOS = {
  'trial-frame-patient': { alt: 'Smiling patient wearing a trial frame while an optometrist holds up a test lens', ratio: 1.5 },
  'slit-lamp-exam': { alt: 'Optometrist examining a patient at a slit lamp, with a letter chart on the wall behind them', ratio: 0.667 },
  'slit-lamp-close': { alt: 'Optometrist looking into a patient’s eyes through a slit lamp', ratio: 0.667 },
  'optometrist-consult': { alt: 'Optometrist in a white coat talking to a patient across the slit lamp', ratio: 1.5 },
  'trial-frame-fitting': { alt: 'Optometrist adjusting the lenses in a patient’s trial frame', ratio: 0.667 },
  'frames-on-shelf': { alt: 'Rows of spectacle frames on glass shelves in an optometry practice', ratio: 0.67 },
  'choosing-frames': { alt: 'Hands lifting a pair of black frames from an optical display', ratio: 0.667 },
  'fitting-glasses': { alt: 'Optometrist fitting a finished pair of glasses on a patient', ratio: 0.668 },
} as const

export type PhotoName = keyof typeof PHOTOS

type PhotoProps = { name: PhotoName; sizes?: string | undefined; priority?: boolean | undefined; decorative?: boolean | undefined; className?: string | undefined }

export function Photo({ name, sizes = '(max-width: 999px) 100vw, 50vw', priority = false, decorative = false, className = '' }: PhotoProps) {
  const photo = PHOTOS[name]
  return (
    <img
      className={`photo ${className}`}
      src={media[`${name}-1600.webp`]}
      srcSet={`${media[`${name}-800.webp`]} 800w, ${media[`${name}-1600.webp`]} 1600w`}
      sizes={sizes}
      width={1600}
      height={Math.round(1600 * photo.ratio)}
      alt={decorative ? '' : photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
