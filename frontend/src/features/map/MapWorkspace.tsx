import { Map } from 'lucide-react'
import { Card } from '../../components/ui/Card/Card'

export function MapWorkspace() {
  return (
    <div className="relative flex h-full flex-col bg-accent-light">
      <div className="absolute inset-x-0 top-0 z-10 grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4 lg:max-w-2xl">
        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Branches</p>
          <p className="mt-1 text-xl font-semibold text-primary">0</p>
        </Card>

        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Nearest</p>
          <p className="mt-1 text-xl font-semibold text-primary">—</p>
        </Card>

        <Card className="min-w-0 p-3">
          <p className="text-xs text-muted">Territories</p>
          <p className="mt-1 text-xl font-semibold text-primary">0</p>
        </Card>
      </div>

      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <Map
          size={40}
          className="text-accent"
          aria-hidden="true"
        />

        <h2 className="text-lg font-semibold text-primary">
          Map workspace
        </h2>

        <p className="max-w-xs text-sm text-muted">
          Explore branch locations and visualize service territories.
        </p>
      </div>
    </div>
  )
}
