import { AppShell } from './components/layout/AppShell'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { MapWorkspace } from './features/map/MapWorkspace'

function App() {
  return (
    <AppShell header={<Header />} sidebar={<Sidebar />}>
      <MapWorkspace />
    </AppShell>
  )
}

export default App
