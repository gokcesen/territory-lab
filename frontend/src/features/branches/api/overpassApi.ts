import type { Branch } from '../../../types/branch'
import type { OverpassResponse } from '../../../types/overpass'
import { mapOverpassElement } from '../mappers/overpassMapper'

const OVERPASS_API_URL =
  'https://overpass.private.coffee/api/interpreter'

const REQUEST_TIMEOUT_MS = 90_000

export async function fetchBranches(
  brand: string,
  signal?: AbortSignal,
): Promise<Branch[]> {
  const normalizedBrand = brand.trim()

  if (!normalizedBrand) {
    return []
  }

  const escapedBrand = normalizedBrand
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/[\r\n]/g, ' ')

  const query = `
    [out:json][timeout:25];

    area["name"="Berlin"]["admin_level"="4"]["boundary"="administrative"]->.berlin;

    (
      nwr["brand"="${escapedBrand}"](area.berlin);
      nwr["name"="${escapedBrand}"](area.berlin);
    );

    out center;
  `

  const timeoutSignal = AbortSignal.timeout(REQUEST_TIMEOUT_MS)

  const requestSignal = signal
    ? AbortSignal.any([signal, timeoutSignal])
    : timeoutSignal

  const response = await fetch(OVERPASS_API_URL, {
    method: 'POST',
    body: new URLSearchParams({ data: query }),
    signal: requestSignal,
  })

  if (!response.ok) {
    throw new Error(`Overpass API request failed: ${response.status}`)
  }

  const data: OverpassResponse = await response.json()

  return data.elements
    .map(mapOverpassElement)
    .filter((branch): branch is Branch => branch !== null)
}
