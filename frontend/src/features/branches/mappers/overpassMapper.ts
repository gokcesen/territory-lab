import type { Branch } from '../../../types/branch'
import type { OverpassElement } from '../../../types/overpass'

export function mapOverpassElement(element: OverpassElement): Branch | null {
  const tags = element.tags ?? {}

  if (
    tags['disused:shop'] ||
    tags['disused:amenity'] ||
    tags['abandoned:shop'] ||
    tags['abandoned:amenity'] ||
    tags['closed:shop'] ||
    tags['closed:amenity']
  ) {
    return null
  }

  const latitude = element.lat ?? element.center?.lat
  const longitude = element.lon ?? element.center?.lon

  if (latitude === undefined || longitude === undefined) {
    return null
  }

  const name = tags.name ?? tags.brand

  if (!name) {
    return null
  }

  const address = [
    tags['addr:street'],
    tags['addr:housenumber'],
    tags['addr:postcode'],
    tags['addr:city'],
  ]
    .filter(Boolean)
    .join(' ')

  return {
    id: `${element.type}-${element.id}`,
    name,
    brand: tags.brand ?? name,
    category: tags.shop ?? tags.amenity,
    location: {
      latitude,
      longitude,
    },
    address: address || undefined,
  }
}
