import { AppShell } from './components/layout/AppShell'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { MapWorkspace } from './features/map/MapWorkspace'
import { WorkspaceProvider } from './context/WorkspaceProvider'

function App() {
  return (
    <WorkspaceProvider>
      <AppShell header={<Header />} sidebar={<Sidebar />}>
        <MapWorkspace />
      </AppShell>
    </WorkspaceProvider>
  )
}

export default App
