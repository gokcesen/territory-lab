import { Polygon } from 'react-leaflet'
import type { VoronoiTerritory } from '../../types/territory'
import { useWorkspace } from '../../hooks/useWorkspace'

interface VoronoiLayerProps {
  territories: VoronoiTerritory[]
}

export function VoronoiLayer({ territories }: VoronoiLayerProps) {
  const { layers } = useWorkspace()

  if (!layers.voronoi) {
    return null
  }

  return (
    <>
      {territories.map((territory) => (
        <Polygon
          key={territory.branchId}
          positions={territory.boundary.map(({ latitude, longitude }) => [latitude, longitude])}
          pathOptions={{
            color: '#334155',
            weight: 2,
            opacity: 0.9,
            fillColor: '#337f71',
            fillOpacity: 0.15,
          }}
          interactive={false}
        />
      ))}
    </>
  )
}
