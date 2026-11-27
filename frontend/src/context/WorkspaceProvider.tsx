import { useState, useCallback, useMemo, type ReactNode } from 'react'
import { WorkspaceContext } from './WorkspaceContext'
import type { Coordinates } from '../types/branch'
import type { MapLayers } from '../types/workspace'

interface WorkspaceProviderProps {
  children: ReactNode
}

export function WorkspaceProvider({ children }: WorkspaceProviderProps) {
  const [selectedBrand, setBrand] = useState<string | null>(null)
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null)
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null)
  const [isSelectingLocation, setIsSelectingLocation] = useState(false)

  const [layers, setLayers] = useState<MapLayers>({
    voronoi: true,
    delaunay: false,
    coverage: false,
  })

  const setSelectedBrand = useCallback((brand: string | null) => {
    setBrand(brand)
    setSelectedBranchId(null)
  }, [])

  const toggleLayer = useCallback((layer: keyof MapLayers) => {
    setLayers((previous) => ({
      ...previous,
      [layer]: !previous[layer],
    }))
  }, [])

  const value = useMemo(
    () => ({
      selectedBrand,
      selectedBranchId,
      userLocation,
      isSelectingLocation,
      layers,
      setSelectedBrand,
      setSelectedBranchId,
      setUserLocation,
      setIsSelectingLocation,
      toggleLayer,
    }),
    [
      selectedBrand,
      selectedBranchId,
      userLocation,
      isSelectingLocation,
      layers,
      setSelectedBrand,
      toggleLayer,
    ],
  )

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}
