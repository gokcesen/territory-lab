import { describe, expect, it } from 'vitest'
import { calculateDistance } from './distance'

const berlin = {
  latitude: 52.52,
  longitude: 13.405,
}

const paris = {
  latitude: 48.8566,
  longitude: 2.3522,
}

describe('calculateDistance', () => {
  it('returns zero for identical coordinates', () => {
    expect(calculateDistance(berlin, berlin)).toBe(0)
  })

  it('calculates the distance between two cities', () => {
    const distance = calculateDistance(berlin, paris)

    expect(distance).toBeGreaterThan(875)
    expect(distance).toBeLessThan(880)
  })

  it('returns the same distance regardless of direction', () => {
    expect(calculateDistance(berlin, paris)).toBeCloseTo(
      calculateDistance(paris, berlin),
      10,
    )
  })

  it('calculates short distances accurately', () => {
    const destination = {
      latitude: 52.521,
      longitude: 13.405,
    }

    expect(calculateDistance(berlin, destination)).toBeCloseTo(
      0.1112,
      4,
    )
  })

  it('handles coordinates across the antimeridian', () => {
    const origin = { latitude: 0, longitude: 179 }
    const destination = { latitude: 0, longitude: -179 }

    expect(calculateDistance(origin, destination)).toBeCloseTo(
      222.39,
      2,
    )
  })
})
