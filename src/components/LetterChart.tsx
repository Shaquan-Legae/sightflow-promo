/** Optotypes on the 5 × 5 grid real letter charts use, one unit of stroke. The rows spell SIGHTFLOW. */
const GLYPHS: Record<string, string> = {
  S: 'M4.35 1.1A2 1 0 1 0 2.5 2.5A2 1 0 1 1 .65 3.9',
  I: 'M2.5 0V5',
  G: 'M4.1 1.3A2 2 0 1 0 4.5 2.5H2.6',
  H: 'M.5 0V5M4.5 0V5M.5 2.5H4.5',
  T: 'M0 .5H5M2.5 0V5',
  F: 'M.5 0V5M0 .5H5M.5 2.5H4',
  L: 'M.5 0V5M0 4.5H5',
  O: 'M2.5 .5A2 2 0 1 1 2.5 4.5A2 2 0 1 1 2.5 .5Z',
  W: 'M.5 0L1.5 4.4L2.5 1.4L3.5 4.4L4.5 0',
}

const ROWS = [
  { letters: 'S', size: 30, gap: 0, y: 0 },
  { letters: 'IG', size: 21, gap: 18, y: 44 },
  { letters: 'HTF', size: 14.5, gap: 13, y: 78 },
  { letters: 'LOW', size: 10, gap: 18, y: 104 },
]

export function LetterChart({ className = '' }: { className?: string | undefined }) {
  return (
    <svg className={`letter-chart ${className}`} viewBox="0 0 70 114" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      {ROWS.map(({ letters, size, gap, y }) => {
        const width = letters.length * size + (letters.length - 1) * gap
        return [...letters].map((letter, index) => (
          <path key={letter} d={GLYPHS[letter]} transform={`translate(${35 - width / 2 + index * (size + gap)} ${y}) scale(${size / 5})`} />
        ))
      })}
    </svg>
  )
}
