import { Crosshair } from 'lucide-react'
import { Button } from '../../components/ui/Button/Button'
import { Card } from '../../components/ui/Card/Card'
import { useWorkspace } from '../../hooks/useWorkspace'

export function LocationSelectionOverlay() {
  const { isSelectingLocation, setIsSelectingLocation } = useWorkspace()

  if (!isSelectingLocation) {
    return null
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10 flex justify-center px-4">
      <Card className="pointer-events-auto flex items-center gap-3 p-3 shadow-panel">
        <Crosshair size={20} className="shrink-0 text-accent" aria-hidden="true" />

        <p role="status" className="text-sm font-medium text-content">
          Select a location on the map
        </p>

        <Button variant="ghost" size="sm" onClick={() => setIsSelectingLocation(false)}>
          Cancel
        </Button>
      </Card>
    </div>
  )
}
