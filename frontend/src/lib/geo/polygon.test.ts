import { describe, expect, it } from 'vitest'
import { calculatePolygonArea } from './polygon'
import type { ProjectedCoordinates } from './projection'

const square: ProjectedCoordinates[] = [
  [0, 0],
  [1000, 0],
  [1000, 1000],
  [0, 1000],
]

describe('calculatePolygonArea', () => {
  it('calculates the area of a square in square kilometers', () => {
    expect(calculatePolygonArea(square)).toBeCloseTo(1)
  })

  it('calculates the area of a triangle', () => {
    expect(
      calculatePolygonArea([
        [0, 0],
        [1000, 0],
        [0, 1000],
      ]),
    ).toBeCloseTo(0.5)
  })

  it('returns the same area regardless of vertex order direction', () => {
    expect(calculatePolygonArea([...square].reverse())).toBeCloseTo(1)
  })

  it('handles closed polygons', () => {
    expect(
      calculatePolygonArea([...square, square[0]]),
    ).toBeCloseTo(1)
  })

  it('returns zero for an empty polygon', () => {
    expect(calculatePolygonArea([])).toBe(0)
  })

  it('returns zero for fewer than three vertices', () => {
    expect(
      calculatePolygonArea([
        [0, 0],
        [1000, 0],
      ]),
    ).toBe(0)
  })

  it('handles large projected coordinate values', () => {
    const polygon: ProjectedCoordinates[] = square.map(([x, y]) => [
      x + 390_000,
      y + 5_820_000,
    ])

    expect(calculatePolygonArea(polygon)).toBeCloseTo(1)
  })
})
