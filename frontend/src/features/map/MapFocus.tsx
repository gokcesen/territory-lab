import { useEffect } from 'react'
import { useMap } from 'react-leaflet'
import type { Branch } from '../../types/branch'
import { useWorkspace } from '../../hooks/useWorkspace'

interface MapFocusProps {
  branches: Branch[]
}

export function MapFocus({ branches }: MapFocusProps) {
  const map = useMap()
  const { selectedBranchId, userLocation } = useWorkspace()

  const selectedBranch = branches.find((branch) => branch.id === selectedBranchId)

  useEffect(() => {
    if (!selectedBranch) {
      return
    }

    map.flyTo([selectedBranch.location.latitude, selectedBranch.location.longitude], 16, {
      duration: 0.8,
    })
  }, [map, selectedBranch])

  useEffect(() => {
    if (!userLocation) {
      return
    }

    map.flyTo([userLocation.latitude, userLocation.longitude], 15, {
      duration: 0.8,
    })
  }, [map, userLocation])

  return null
}
