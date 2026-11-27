import { LocateFixed, MapPin, Layers, Crosshair, X } from 'lucide-react'
import { Button } from '../ui/Button/Button'
import { useWorkspace } from '../../hooks/useWorkspace'
import { useGeolocation } from '../../hooks/useGeolocation'
import { BrandSearch } from '../../features/branches/components/BrandSearch'
import { BranchList } from '../../features/branches/components/BranchList'
import { useBranches } from '../../features/branches/hooks/useBranches'
import { useBranchAnalysis } from '../../features/branches/hooks/useBranchAnalysis'

interface SidebarProps {
  onBranchSelect?: () => void
}

export function Sidebar({ onBranchSelect }: SidebarProps) {
  const {
    layers,
    toggleLayer,
    selectedBrand,
    userLocation,
    isSelectingLocation,
    setIsSelectingLocation,
  } = useWorkspace()

  const { requestLocation, isLocating, error } = useGeolocation()

  const { data: branches = [], isLoading, isError } = useBranches(selectedBrand)
  const { rankedBranches } = useBranchAnalysis()

  const displayedBranches = userLocation ? rankedBranches : branches

  function handleLocationSelection() {
    if (isSelectingLocation) {
      setIsSelectingLocation(false)
      return
    }

    setIsSelectingLocation(true)
    onBranchSelect?.()
  }

  return (
    <div className="flex h-full flex-col">
      <section className="flex shrink-0 flex-col gap-4 border-b border-border p-4">
        <div>
          <h2 className="text-base font-semibold text-primary">
            Explore branches
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Discover nearby locations and explore their service territories.
          </p>
        </div>

        <BrandSearch />

        <div className="flex flex-col gap-2">
          <Button
            variant="secondary"
            className="w-full"
            leadingIcon={<LocateFixed size={16} />}
            onClick={requestLocation}
            isLoading={isLocating}
            disabled={isSelectingLocation}
          >
            {isLocating ? 'Finding your location...' : 'Use my location'}
          </Button>

          <Button
            variant={isSelectingLocation ? 'primary' : 'secondary'}
            className="w-full"
            leadingIcon={isSelectingLocation ? <X size={16} /> : <Crosshair size={16} />}
            onClick={handleLocationSelection}
            disabled={isLocating}
          >
            {isSelectingLocation ? 'Cancel selection' : 'Select on map'}
          </Button>
        </div>

        {error && (
          <p role="alert" className="text-xs text-danger">
            {error}
          </p>
        )}
      </section>

      <section className="flex min-h-0 flex-1 flex-col p-4">
        <div className="mb-4 flex shrink-0 items-center justify-between">
          <h2 className="text-sm font-semibold text-primary">
            Nearby branches
          </h2>
          <span className="text-xs text-muted">
            {displayedBranches.length} branches
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {isLoading ? (
            <p role="status" className="py-8 text-center text-sm text-muted">
              Loading branches...
            </p>
          ) : isError ? (
            <p className="py-8 text-center text-sm text-danger">
              Unable to display branches.
            </p>
          ) : displayedBranches.length > 0 ? (
            <BranchList
              branches={displayedBranches}
              onBranchSelect={onBranchSelect}
            />
          ) : (
            <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
              <MapPin size={28} className="text-muted" aria-hidden="true" />
              <p className="text-sm font-medium text-content">
                No branches to display
              </p>
              <p className="text-xs leading-relaxed text-muted">
                {selectedBrand
                  ? `No branches found for ${selectedBrand}.`
                  : 'Search for a brand to discover nearby locations.'}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="shrink-0 border-t border-border p-4">
        <div className="flex items-center gap-2">
          <Layers size={16} className="text-muted" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-primary">Map layers</h2>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <label className="flex items-center gap-2 text-sm text-content">
            <input
              type="checkbox"
              checked={layers.voronoi}
              onChange={() => toggleLayer('voronoi')}
              className="size-4 accent-accent"
            />
            Voronoi territories
          </label>

          <label className="flex items-center gap-2 text-sm text-content">
            <input
              type="checkbox"
              checked={layers.delaunay}
              onChange={() => toggleLayer('delaunay')}
              className="size-4 accent-accent"
            />
            Delaunay triangulation
          </label>

          <label className="flex items-center gap-2 text-sm text-content">
            <input
              type="checkbox"
              checked={layers.coverage}
              onChange={() => toggleLayer('coverage')}
              className="size-4 accent-accent"
            />
            Coverage radius
          </label>
        </div>
      </section>
    </div>
  )
}
