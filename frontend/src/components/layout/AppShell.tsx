import { useState, useRef, type ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Menu, X } from 'lucide-react'
import { IconButton } from '../ui/IconButton/IconButton'
import { useMediaQuery } from '../../hooks/useMediaQuery'

interface AppShellProps {
  header: ReactNode
  renderSidebar: (closeSidebar?: () => void) => ReactNode
  children: ReactNode
}

export function AppShell({ header, renderSidebar, children }: AppShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const mainRef = useRef<HTMLElement>(null)

  if (isDesktop && isSidebarOpen) {
    setIsSidebarOpen(false)
  }

  return (
    <Dialog.Root open={!isDesktop && isSidebarOpen} onOpenChange={setIsSidebarOpen}>
      <div className="flex h-dvh flex-col overflow-hidden bg-canvas">
        <header className="flex shrink-0 items-center gap-3 bg-primary px-4">
          <Dialog.Trigger asChild>
            <IconButton
              label="Open sidebar"
              icon={<Menu size={20} />}
              variant="ghost"
              className="size-11 text-white hover:bg-white/10 lg:hidden"
            />
          </Dialog.Trigger>

          <div className="min-w-0 flex-1">{header}</div>
        </header>

        <div className="relative flex min-h-0 flex-1">
          <aside
            aria-label="Workspace sidebar"
            className="hidden w-80 shrink-0 overflow-y-auto border-r border-border bg-surface lg:block xl:w-96"
          >
            {renderSidebar()}
          </aside>

          <main
            ref={mainRef}
            tabIndex={-1}
            className="relative min-h-0 min-w-0 flex-1 overflow-hidden"
          >
            {children}
          </main>
        </div>
      </div>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[1100] bg-black/40" />

        <Dialog.Content
          className="fixed inset-y-0 left-0 z-[1200] flex w-80 max-w-[85vw] flex-col border-r border-border bg-surface"
          onCloseAutoFocus={(event) => {
            if (window.matchMedia('(min-width: 1024px)').matches) {
              event.preventDefault()
              mainRef.current?.focus()
            }
          }}
        >
          <div className="flex items-center justify-between border-b border-border p-4">
            <Dialog.Title className="font-semibold text-primary">Workspace</Dialog.Title>

            <Dialog.Close asChild>
              <IconButton
                label="Close sidebar"
                icon={<X size={20} />}
                variant="ghost"
                className="size-11"
              />
            </Dialog.Close>
          </div>

          <Dialog.Description className="sr-only">
            Search for branches, select a location, and manage map layers.
          </Dialog.Description>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {renderSidebar(() => setIsSidebarOpen(false))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
