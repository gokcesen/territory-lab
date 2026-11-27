import { createContext } from 'react'
import type { Coordinates } from '../types/branch'
import type { WorkspaceState, MapLayers } from '../types/workspace'

export interface WorkspaceContextValue extends WorkspaceState {
  setSelectedBrand: (brand: string | null) => void
  setSelectedBranchId: (branchId: string | null) => void
  setUserLocation: (location: Coordinates | null) => void
  setIsSelectingLocation: (isSelecting: boolean) => void
  toggleLayer: (layer: keyof MapLayers) => void
}

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)
