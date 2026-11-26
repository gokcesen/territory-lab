import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { AppShell } from './components/layout/AppShell'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { MapWorkspace } from './features/map/MapWorkspace'
import { WorkspaceProvider } from './context/WorkspaceProvider'
import { queryClient } from './lib/queryClient'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WorkspaceProvider>
        <AppShell
          header={<Header />}
          renderSidebar={(closeSidebar) => <Sidebar onBranchSelect={closeSidebar} />}
        >
          <MapWorkspace />
        </AppShell>
      </WorkspaceProvider>

      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}

export default App
