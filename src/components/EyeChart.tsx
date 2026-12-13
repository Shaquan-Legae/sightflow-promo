import type { CSSProperties } from 'react'
import { formatRand } from '../lib/calculations'
import { CountUp } from './Numbers'

export type ChartLine = { key: string; label: string; working: string; value: number }

/** Every amount is set so the area of the figure matches the money, like the lines on an eye chart. */
export function EyeChart({ total, lines, countUp = false }: { total: ChartLine; lines: ChartLine[]; countUp?: boolean | undefined }) {
  return (
    <div className="eye-chart">
      <ol style={{ '--len': formatRand(total.value).length } as CSSProperties}>
        {[total, ...lines].map((line) => (
          <li key={line.key} style={{ '--scale': Math.sqrt(line.value / Math.max(total.value, 1)).toFixed(4) } as CSSProperties}>
            <span className="eye-chart__label">{line.label}</span>
            <strong className="eye-chart__value">{countUp ? <CountUp value={line.value} format={formatRand} /> : formatRand(line.value)}</strong>
            <span className="eye-chart__working">{line.working}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
