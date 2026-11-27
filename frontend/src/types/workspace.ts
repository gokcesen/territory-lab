import type { Coordinates } from './branch'

export interface MapLayers {
  voronoi: boolean
  delaunay: boolean
  coverage: boolean
}

export interface WorkspaceState {
  selectedBrand: string | null
  selectedBranchId: string | null
  userLocation: Coordinates | null
  isSelectingLocation: boolean
  layers: MapLayers
}
