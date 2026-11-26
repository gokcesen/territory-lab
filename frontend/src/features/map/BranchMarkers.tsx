import { divIcon } from 'leaflet'
import { Marker, Popup } from 'react-leaflet'
import type { Branch } from '../../types/branch'
import { useWorkspace } from '../../hooks/useWorkspace'

const defaultIcon = divIcon({
  className: '',
  html: '<div class="size-4 rounded-full border-2 border-white bg-accent"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8],
})

const selectedIcon = divIcon({
  className: '',
  html: '<div class="size-4 rounded-full border-2 border-white bg-primary"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
  popupAnchor: [0, -8],
})

interface BranchMarkersProps {
  branches: Branch[]
}

export function BranchMarkers({ branches }: BranchMarkersProps) {
  const { selectedBranchId, setSelectedBranchId } = useWorkspace()

  return (
    <>
      {branches.map((branch) => (
        <Marker
          key={branch.id}
          position={[branch.location.latitude, branch.location.longitude]}
          icon={selectedBranchId === branch.id ? selectedIcon : defaultIcon}
          title={branch.name}
          eventHandlers={{
            click: () => setSelectedBranchId(branch.id),
          }}
        >
          <Popup>
            <strong>{branch.name}</strong>

            {branch.category && <div>{branch.category}</div>}

            {branch.address && <div>{branch.address}</div>}
          </Popup>
        </Marker>
      ))}
    </>
  )
}
