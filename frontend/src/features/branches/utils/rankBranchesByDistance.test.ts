import { describe, expect, it } from 'vitest'
import type { Branch, Coordinates } from '../../../types/branch'
import { rankBranchesByDistance } from './rankBranchesByDistance'

const origin: Coordinates = {
  latitude: 52.52,
  longitude: 13.405,
}

const branches: Branch[] = [
  {
    id: '1',
    name: 'Store A',
    brand: 'dm',
    location: { latitude: 52.55, longitude: 13.405 },
  },
  {
    id: '2',
    name: 'Store B',
    brand: 'dm',
    location: { latitude: 52.521, longitude: 13.405 },
  },
  {
    id: '3',
    name: 'Store C',
    brand: 'dm',
    location: { latitude: 52.53, longitude: 13.405 },
  },
]

describe('rankBranchesByDistance', () => {
  it('sorts branches from nearest to farthest', () => {
    const result = rankBranchesByDistance(branches, origin)

    expect(result.map((branch) => branch.id)).toEqual([
      '2',
      '3',
      '1',
    ])
  })

  it('includes the calculated distance for each branch', () => {
    const result = rankBranchesByDistance(branches, origin)

    expect(result[0].distanceKm).toBeCloseTo(0.1112, 4)
    expect(result[1].distanceKm).toBeCloseTo(1.1119, 4)
    expect(result[2].distanceKm).toBeCloseTo(3.3358, 4)
  })

  it('does not mutate the original branches', () => {
    const original = structuredClone(branches)

    rankBranchesByDistance(branches, origin)

    expect(branches).toEqual(original)
  })

  it('returns an empty array when no branches exist', () => {
    expect(rankBranchesByDistance([], origin)).toEqual([])
  })

  it('returns zero distance for a branch at the origin', () => {
    const branch: Branch = {
      id: '4',
      name: 'Store D',
      brand: 'dm',
      location: origin,
    }

    const result = rankBranchesByDistance([branch], origin)

    expect(result[0].distanceKm).toBe(0)
  })
})
