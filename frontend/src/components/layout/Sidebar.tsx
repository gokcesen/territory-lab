import { Search, LocateFixed, MapPin, Layers } from 'lucide-react'
import { Input } from '../ui/Input/Input'
import { Button } from '../ui/Button/Button'
import { useWorkspace } from '../../hooks/useWorkspace'

export function Sidebar() {
  const { layers, toggleLayer } = useWorkspace()

  return (
    <div className="flex h-full flex-col">
      <section className="flex flex-col gap-4 border-b border-border p-4">
        <div>
          <h2 className="text-base font-semibold text-primary">Explore branches</h2>

          <p className="mt-1 text-xs leading-relaxed text-muted">
            Discover nearby locations and explore their service territories.
          </p>
        </div>

        <Input
          label="Brand"
          placeholder="Search for a brand..."
          leadingIcon={<Search size={16} />}
        />

        <Button variant="secondary" className="w-full" leadingIcon={<LocateFixed size={16} />}>
          Use my location
        </Button>
      </section>

      <section className="min-h-0 flex-1 p-4">
        <h2 className="text-sm font-semibold text-primary">Nearby branches</h2>

        <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
          <MapPin size={28} className="text-muted" aria-hidden="true" />

          <p className="text-sm font-medium text-content">No branches to display</p>

          <p className="text-xs leading-relaxed text-muted">
            Search for a brand to discover nearby locations.
          </p>
        </div>
      </section>

      <section className="border-t border-border p-4">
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
