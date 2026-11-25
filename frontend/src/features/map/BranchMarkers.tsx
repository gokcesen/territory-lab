import { CircleMarker, Popup } from 'react-leaflet'
import type { Branch } from '../../types/branch'

interface BranchMarkersProps {
  branches: Branch[]
}

export function BranchMarkers({ branches }: BranchMarkersProps) {
  return (
    <>
      {branches.map((branch) => (
        <CircleMarker
          key={branch.id}
          center={[branch.location.latitude, branch.location.longitude]}
          radius={8}
          pathOptions={{
            color: '#ffffff',
            fillColor: '#337f71',
            fillOpacity: 1,
            weight: 2,
          }}
        >
          <Popup>
            <div className="flex flex-col gap-1">
              <h3 className="text-sm font-semibold text-primary">{branch.name}</h3>

              {branch.category && <span className="text-xs text-muted">{branch.category}</span>}

              {branch.address && <span className="text-xs text-content">{branch.address}</span>}
            </div>
          </Popup>
        </CircleMarker>
      ))}
    </>
  )
}
