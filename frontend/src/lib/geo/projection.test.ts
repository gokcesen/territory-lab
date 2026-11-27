import { describe, expect, it } from 'vitest'
import {
  projectCoordinates,
  unprojectCoordinates,
} from './projection'

const berlin = {
  latitude: 52.52,
  longitude: 13.405,
}

describe('projectCoordinates', () => {
  it('converts geographic coordinates to metric coordinates', () => {
    const [x, y] = projectCoordinates(berlin)

    expect(x).toBeGreaterThan(390_000)
    expect(x).toBeLessThan(400_000)

    expect(y).toBeGreaterThan(5_810_000)
    expect(y).toBeLessThan(5_830_000)
  })

  it('returns finite projected coordinates', () => {
    const [x, y] = projectCoordinates(berlin)

    expect(Number.isFinite(x)).toBe(true)
    expect(Number.isFinite(y)).toBe(true)
  })

  it('preserves local distances in meters', () => {
    const [x1, y1] = projectCoordinates(berlin)

    const [x2, y2] = projectCoordinates({
      latitude: 52.521,
      longitude: 13.405,
    })

    const distance = Math.hypot(x2 - x1, y2 - y1)

    expect(distance).toBeGreaterThan(111)
    expect(distance).toBeLessThan(112)
  })
})

describe('unprojectCoordinates', () => {
  it('restores the original geographic coordinates', () => {
    const projected = projectCoordinates(berlin)
    const restored = unprojectCoordinates(projected)

    expect(restored.latitude).toBeCloseTo(berlin.latitude, 6)
    expect(restored.longitude).toBeCloseTo(berlin.longitude, 6)
  })
})
