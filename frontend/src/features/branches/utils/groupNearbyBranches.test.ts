import { describe, expect, it } from 'vitest'
import type { Branch } from '../../../types/branch'
import { groupNearbyBranches } from './groupNearbyBranches'

const store: Branch = {
  id: '1',
  name: 'IKEA',
  brand: 'IKEA',
  category: 'shop',
  location: { latitude: 52.52, longitude: 13.405 },
}

const restaurant: Branch = {
  id: '2',
  name: 'IKEA Restaurant',
  brand: 'IKEA',
  category: 'restaurant',
  location: { latitude: 52.521, longitude: 13.405 },
}

const distantStore: Branch = {
  id: '3',
  name: 'IKEA',
  brand: 'IKEA',
  category: 'shop',
  location: { latitude: 52.53, longitude: 13.405 },
}

describe('groupNearbyBranches', () => {
  it('groups branches within 500 meters', () => {
    expect(groupNearbyBranches([store, restaurant])).toEqual([store])
  })

  it('preserves branches outside the grouping distance', () => {
    expect(groupNearbyBranches([store, distantStore])).toHaveLength(2)
  })

  it('prioritizes shops over restaurants', () => {
    expect(groupNearbyBranches([restaurant, store])).toEqual([store])
  })

  it('supports a custom grouping distance', () => {
    expect(groupNearbyBranches([store, restaurant], 0.05)).toHaveLength(2)
  })

  it('does not mutate the original branches', () => {
    const branches = [restaurant, store, distantStore]
    const original = structuredClone(branches)

    groupNearbyBranches(branches)

    expect(branches).toEqual(original)
  })

  it('returns an empty array when no branches exist', () => {
    expect(groupNearbyBranches([])).toEqual([])
  })

  it('prevents chain-based grouping', () => {
    const middle: Branch = {
      ...store,
      id: '2',
      location: { latitude: 52.523, longitude: 13.405 },
    }

    const end: Branch = {
      ...store,
      id: '3',
      location: { latitude: 52.526, longitude: 13.405 },
    }

    expect(groupNearbyBranches([store, middle, end])).toEqual([store, end])
  })
})
