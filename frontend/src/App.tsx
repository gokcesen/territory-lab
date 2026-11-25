function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas p-6">
      <section className="w-full max-w-md rounded-panel border border-border bg-surface p-8 shadow-panel">
        <span className="text-xs font-semibold tracking-widest text-accent uppercase">
          Geospatial Analytics
        </span>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-primary">TerritoryLab</h1>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          Explore locations, analyze territories, and understand spatial proximity.
        </p>

        <button
          type="button"
          className="mt-6 w-full rounded-control bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          Explore territories
        </button>
      </section>
    </main>
  )
}

export default App
