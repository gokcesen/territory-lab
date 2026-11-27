import { describe, expect, it } from 'vitest'
import type { Branch } from '../../types/branch'
import { unprojectCoordinates } from './projection'
import { generateVoronoiTerritories, type VoronoiBounds } from './voronoi'

const bounds: VoronoiBounds = [390_000, 5_820_000, 392_000, 5_822_000]

const branches: Branch[] = [
  {
    id: '1',
    name: 'Store A',
    brand: 'dm',
    location: unprojectCoordinates([390_500, 5_821_000]),
  },
  {
    id: '2',
    name: 'Store B',
    brand: 'dm',
    location: unprojectCoordinates([391_500, 5_821_000]),
  },
]

describe('generateVoronoiTerritories', () => {
  it('returns an empty array when no branches exist', () => {
    expect(generateVoronoiTerritories([], bounds)).toEqual([])
  })

  it('creates one territory per distinct branch location', () => {
    const territories = generateVoronoiTerritories(branches, bounds)

    expect(territories).toHaveLength(2)
    expect(territories.map((territory) => territory.branchId)).toEqual(['1', '2'])
  })

  it('divides the area equally between symmetric branch locations', () => {
    const territories = generateVoronoiTerritories(branches, bounds)

    territories.forEach((territory) => {
      expect(territory.areaKm2).toBeCloseTo(2, 4)
    })
  })

  it('preserves the total bounded area', () => {
    const territories = generateVoronoiTerritories(branches, bounds)

    const totalArea = territories.reduce((sum, territory) => sum + territory.areaKm2, 0)

    expect(totalArea).toBeCloseTo(4, 4)
  })

  it('assigns the entire bounded area to a single branch', () => {
    const territories = generateVoronoiTerritories([branches[0]], bounds)

    expect(territories).toHaveLength(1)
    expect(territories[0].areaKm2).toBeCloseTo(4, 4)
  })
})
