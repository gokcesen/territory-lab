import type { ProjectedCoordinates } from './projection'

export function calculatePolygonArea(
  polygon: ProjectedCoordinates[],
): number {
  if (polygon.length < 3) {
    return 0
  }

  let area = 0

  const [originX, originY] = polygon[0]

  for (let i = 0; i < polygon.length; i++) {
    const [x1, y1] = polygon[i]
    const [x2, y2] = polygon[(i + 1) % polygon.length]

    area +=
      (x1 - originX) * (y2 - originY) -
      (x2 - originX) * (y1 - originY)
  }

  return Math.abs(area) / 2 / 1_000_000
}
