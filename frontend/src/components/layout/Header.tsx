import { MapPinned } from 'lucide-react'
import { Badge } from '../ui/Badge/Badge'

export function Header() {
  return (
    <div className="flex h-14 min-w-0 items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <MapPinned
          size={22}
          className="shrink-0 text-white"
          aria-hidden="true"
        />

        <h1 className="truncate text-lg font-semibold tracking-tight text-white">
          TerritoryLab
        </h1>
      </div>

      <div className="hidden items-center gap-3 sm:flex">
        <span className="text-xs text-slate-300">
          Geospatial Analytics
        </span>

        <Badge className="bg-white/10 text-white">
          Beta
        </Badge>
      </div>
    </div>
  )
}
