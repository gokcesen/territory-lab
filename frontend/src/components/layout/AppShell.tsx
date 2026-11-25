import { useState, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'
import { IconButton } from '../ui/IconButton/IconButton'

interface AppShellProps {
  header: ReactNode
  sidebar: ReactNode
  children: ReactNode
}

export function AppShell({ header, sidebar, children }: AppShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-canvas">
      <header className="flex shrink-0 items-center gap-3 bg-primary px-4">
        <IconButton
          label="Open sidebar"
          icon={<Menu size={20} />}
          variant="ghost"
          className="text-white hover:bg-white/10 lg:hidden"
          aria-expanded={isSidebarOpen}
          aria-controls="workspace-sidebar"
          onClick={() => setIsSidebarOpen(true)}
        />

        <div className="min-w-0 flex-1">{header}</div>
      </header>

      <div className="relative flex min-h-0 flex-1">
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-[1100] bg-black/40 lg:hidden"
            aria-hidden="true"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <aside
          id="workspace-sidebar"
          aria-label="Workspace sidebar"
          className={`
            fixed inset-y-0 left-0 z-[1200]
            flex w-80 max-w-[85vw] flex-col
            border-r border-border bg-surface
            transition-[transform,visibility] duration-200
            ${
              isSidebarOpen
                ? 'visible translate-x-0'
                : 'invisible -translate-x-full'
            }
            lg:visible lg:static lg:z-auto lg:max-w-none
            lg:shrink-0 lg:translate-x-0 xl:w-96
          `}
        >
          <div className="flex items-center justify-between border-b border-border p-4 lg:hidden">
            <span className="font-semibold text-primary">Workspace</span>

            <IconButton
              label="Close sidebar"
              icon={<X size={20} />}
              variant="ghost"
              onClick={() => setIsSidebarOpen(false)}
            />
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">{sidebar}</div>
        </aside>

        <main className="relative min-h-0 min-w-0 flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}
