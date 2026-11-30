import { projectCoordinates } from './projection'
import type { VoronoiBounds } from './voronoi'

const berlinCorners = [
  { latitude: 52.33, longitude: 13.08 },
  { latitude: 52.33, longitude: 13.77 },
  { latitude: 52.68, longitude: 13.08 },
  { latitude: 52.68, longitude: 13.77 },
]

const projectedCorners = berlinCorners.map(projectCoordinates)

export const BERLIN_VORONOI_BOUNDS: VoronoiBounds = [
  Math.min(...projectedCorners.map(([x]) => x)),
  Math.min(...projectedCorners.map(([, y]) => y)),
  Math.max(...projectedCorners.map(([x]) => x)),
  Math.max(...projectedCorners.map(([, y]) => y)),
]
