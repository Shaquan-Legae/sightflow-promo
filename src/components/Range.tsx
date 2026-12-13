import type { CSSProperties } from 'react'

export function Range({ label, value, display = value, min, max, step = 1, onChange }: { label: string; value: number; display?: string | undefined | number; min: number; max: number; step?: number | undefined; onChange: (value: number) => void }) {
  const part = (Math.min(Math.max(value, min), max) - min) / (max - min)
  return (
    <label className="range">
      <span>{label}<output>{display}</output></span>
      <span className="range__track" style={{ '--part': part } as CSSProperties}><input type="range" aria-label={label} aria-valuetext={String(display)} min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} /></span>
    </label>
  )
}
