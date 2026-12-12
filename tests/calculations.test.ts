import { describe, expect, it } from 'vitest'
import { calculateRoi, formatRand, roiLines, typicalRoiInputs } from '../src/lib/calculations'

describe('SightFlow ROI calculator', () => {
  it('uses the PRD formula set for the typical practice', () => {
    const result = calculateRoi(typicalRoiInputs)
    expect(result.noShows).toBe(126000)
    expect(Math.round(result.returning)).toBe(336000)
    expect(result.reputation).toBe(30000)
    expect(result.collections).toBe(63000)
    expect(result.staff).toBe(47520)
    expect(Math.round(result.total)).toBe(602520)
    expect(result.hoursSaved).toBe(528)
  })

  it('caps the no-show uplift at the practice current rate', () => {
    const result = calculateRoi({ ...typicalRoiInputs, currentNoShowRate: 2 })
    expect(result.cappedNoShowUplift).toBe(0.02)
    expect(result.noShows).toBe(50400)
  })

  it('lists the parts biggest first and they add up to the total', () => {
    const result = calculateRoi(typicalRoiInputs)
    const lines = roiLines(typicalRoiInputs, result)
    expect(lines.map((line) => line.key)).toEqual(['returning', 'noShows', 'collections', 'staff', 'reputation'])
    expect(lines.reduce((sum, line) => sum + line.value, 0)).toBeCloseTo(result.total)
  })

  it('groups rand amounts with commas, like the rest of the copy', () => {
    expect(formatRand(602520)).toBe('R602,520')
    expect(formatRand(Number.NaN)).toBe('R0')
  })
})
