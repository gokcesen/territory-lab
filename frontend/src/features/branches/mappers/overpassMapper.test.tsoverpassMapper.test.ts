import { describe, expect, it } from 'vitest'
import { mapOverpassElement } from './overpassMapper'

describe('mapOverpassElement', () => {
  it('maps a node to a branch', () => {
    const result = mapOverpassElement({
      type: 'node',
      id: 123,
      lat: 52.52,
      lon: 13.405,
      tags: {
        name: 'Zara',
        brand: 'Zara',
        shop: 'clothes',
      },
    })

    expect(result).toEqual({
      id: 'node-123',
      name: 'Zara',
      brand: 'Zara',
      category: 'clothes',
      location: {
        latitude: 52.52,
        longitude: 13.405,
      },
      address: undefined,
    })
  })

  it('uses center coordinates for a way', () => {
    const result = mapOverpassElement({
      type: 'way',
      id: 456,
      center: {
        lat: 52.58,
        lon: 13.28,
      },
      tags: {
        name: 'Zara',
      },
    })

    expect(result?.location).toEqual({
      latitude: 52.58,
      longitude: 13.28,
    })

    expect(result?.id).toBe('way-456')
  })

  it('returns null when coordinates are missing', () => {
    const result = mapOverpassElement({
      type: 'node',
      id: 789,
      tags: {
        name: 'Zara',
      },
    })

    expect(result).toBeNull()
  })

  it('returns null when name and brand are missing', () => {
    const result = mapOverpassElement({
      type: 'node',
      id: 123,
      lat: 52.52,
      lon: 13.405,
    })

    expect(result).toBeNull()
  })

  it('excludes disused shops', () => {
    const result = mapOverpassElement({
      type: 'node',
      id: 1336721454,
      lat: 52.5175207,
      lon: 13.3889484,
      tags: {
        name: 'Zara',
        brand: 'Zara',
        'disused:shop': 'clothes',
      },
    })

    expect(result).toBeNull()
  })

  it('formats address information', () => {
    const result = mapOverpassElement({
      type: 'node',
      id: 123,
      lat: 52.52,
      lon: 13.405,
      tags: {
        name: 'Zara',
        'addr:street': 'Tauentzienstraße',
        'addr:housenumber': '7',
        'addr:postcode': '10789',
        'addr:city': 'Berlin',
      },
    })

    expect(result?.address).toBe('Tauentzienstraße 7 10789 Berlin')
  })
})
