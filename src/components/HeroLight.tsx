import { GrainGradient } from '@paper-design/shaders-react'
import { useEffect, useState } from 'react'

/** Palette tokens for the clinic light, pale window light first, deepest blue last (see src/styles.css). */
const TOKENS = ['--clinic-light', '--clinic-mid', '--clinic-tint', '--clinic-deep'] as const

/** Paper's colour parser reads hex, rgb and hsl, not OKLCH: let the browser convert each token to sRGB. */
function toRgb(value: string) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d')
  if (!context) return value
  context.fillStyle = value
  context.fillRect(0, 0, 1, 1)
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data
  return `rgb(${r}, ${g}, ${b})`
}

/**
 * Clinic light: the hero's backdrop in the consulting room's light, a still grainy gradient (Paper Shaders) that
 * spreads from the photo when the page opens. It sits behind the copy and the photo, never over them.
 * Without WebGL the layer stays empty and the hero keeps its plain backdrop.
 */
export function HeroLight() {
  const [colors, setColors] = useState<string[]>()

  useEffect(() => {
    const style = getComputedStyle(document.documentElement)
    setColors(TOKENS.map((token) => toRgb(style.getPropertyValue(token).trim())))
  }, [])

  if (!colors) return <div className="hero__light" aria-hidden="true" />
  return (
    <GrainGradient
      className="hero__light"
      aria-hidden="true"
      colors={colors}
      colorBack={colors.at(-1) ?? colors[0] ?? 'transparent'}
      shape="corners"
      softness={1}
      intensity={0.2}
      noise={0.3}
      fit="cover"
      rotation={20}
      scale={1.1}
      speed={0}
    />
  )
}
