# TerritoryLab

**Explore locations. Understand proximity. Analyze territories.**

TerritoryLab is a map-first geospatial discovery and analytics application for exploring physical branch networks. Search for a brand, choose a location, discover nearby branches, and visualize how their geographic territories change across different scenarios.

The project combines real-world OpenStreetMap data, interactive mapping, and computational geometry in a modern React application, with a planned Python and PostgreSQL backend.

> **Status:** In development. The features below describe the planned product, not a completed implementation. The initial release focuses on Berlin, Germany.

## Problem

Traditional store locators show nearby branches as individual points. TerritoryLab goes further by showing how those locations partition geographic space, which branch is closest to a selected location, and how the network changes when branches are added or removed.

The application is not limited to food delivery. It can be used to explore restaurant chains, fashion retailers, supermarkets, coffee shops, and other businesses with multiple physical locations.

## Example workflow

1. Search for a brand, such as Zara, McDonald's, Lidl, or Starbucks.
2. View matching branches on an interactive map.
3. Use your current location (with permission) or select a point on the map.
4. Discover the nearest branch and a ranked list of nearby alternatives.
5. Enable the Voronoi layer to inspect geometric proximity territories.
6. Optionally inspect coverage within a selected distance or simulate a change to the branch network.

## Planned features

### Phase 1 — Frontend MVP

- Brand search across supported retail and restaurant categories.
- Interactive map with real branch locations in Berlin.
- Browser geolocation and manual location selection.
- Nearest-branch discovery and distance-based ranking.
- Voronoi territory visualization for the selected brand.
- Branch details, selection, and layer controls.
- Responsive dashboard with loading, empty, error, and permission-denied states.
- Local, reproducible OpenStreetMap data snapshot for development.

### Phase 2 — Spatial analytics

- Delaunay triangulation to explore geometric branch adjacency.
- Configurable coverage radius and uncovered-area visualization.
- Simulated branch additions and closures with recalculated territories.
- Network metrics and before/after comparisons.
- Unit tests for geometry and component tests for user interactions.
- Reusable UI components documented with Storybook.

### Phase 3 — Backend and persistence

- FastAPI endpoints for brand and branch discovery.
- PostgreSQL with PostGIS for spatial storage, indexing, and queries.
- Python-based OpenStreetMap data ingestion, normalization, and deduplication.
- API integration and caching with TanStack Query.
- Database migrations, backend tests, Docker Compose, and CI.
- Expansion to additional cities, subject to data availability.

## Spatial methodology

A Voronoi diagram partitions a plane into cells around a set of points. In TerritoryLab, each point represents a branch of the selected brand. Every location inside a cell is geometrically closest to that cell's branch, under the chosen distance metric.

For a selected location `x` and branch locations `p_i`, the nearest branch is defined as:

```text
nearest(x) = argmin_i distance(x, p_i)
```

The planned implementation uses `d3-delaunay` to construct Voronoi cells and perform nearest-site queries. Geographic coordinates will be transformed into a suitable local metric coordinate system before planar calculations. The same distance metric will be used for nearest-branch ranking; geometries will be transformed back into geographic coordinates for rendering. Cells will be clipped to a defined analysis extent, and the interface will communicate that results depend on the available branch dataset.

Delaunay triangulation provides a complementary view of spatial adjacency. Its edges are geometric relationships, not roads or delivery routes. Coverage-radius analysis is a separate layer that can overlap between branches, unlike Voronoi cells.

## Architecture

```mermaid
flowchart TD
    U[User] --> F[React + TypeScript dashboard]
    F --> M[React Leaflet map]
    F --> G[Spatial analysis module]
    G --> V[d3-delaunay / Turf.js / Proj4js]
    F --> D[Local branch dataset - MVP]
    F -. Phase 3 .-> A[FastAPI REST API]
    A --> P[(PostgreSQL + PostGIS)]
    O[OpenStreetMap / Overpass API] --> I[Data ingestion]
    I --> D
    I -. Phase 3 .-> P
```

The frontend is implemented first, with data access and geometry separated from presentation. The local dataset can later be replaced by a REST API without changing the core map and dashboard components.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| State management | React Context API; TanStack Query for server state |
| Mapping | Leaflet, React Leaflet, OpenStreetMap |
| Spatial analysis | d3-delaunay, Turf.js, Proj4js, GeoJSON |
| Analytics UI | Recharts |
| Backend (planned) | Python, FastAPI, Pydantic, SQLAlchemy |
| Database (planned) | PostgreSQL, PostGIS, Alembic |
| Testing and documentation | Vitest, React Testing Library, Storybook, Pytest |
| Infrastructure (planned) | Docker Compose, GitHub Actions |
| Data ingestion | Overpass API, OpenStreetMap |

Dependencies are introduced incrementally as features are implemented.

## Repository structure

```text
territory-lab/
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # Shared UI components
│   │   ├── features/     # Search, map, territories, analytics
│   │   ├── hooks/        # Custom React hooks
│   │   ├── context/      # Shared UI state
│   │   ├── services/     # Data access
│   │   ├── types/        # TypeScript models
│   │   ├── utils/        # Pure spatial and utility functions
│   │   └── data/         # Local development datasets
│   └── package.json
├── backend/              # Planned FastAPI service
├── .gitignore
└── README.md
```

## Getting started

Prerequisites: Node.js, npm, and Git. The frontend is being developed with Node.js 24.

From the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. To validate the frontend:

```bash
npm run lint
npm run build
```

Backend setup and test commands will be documented when those components are implemented.

## Data sources and limitations

Branch data is sourced from [OpenStreetMap](https://www.openstreetmap.org/) via the [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API). Brand identifiers and names will be normalized where available. Data may be incomplete, outdated, inconsistently tagged, or duplicated. A search result does not guarantee that a branch is open or currently operating.

- Proximity is geometric, not travel time or road-network distance.
- Voronoi territories are analytical regions, not official service or delivery areas.
- Results are relative to the branches included in the dataset; branches outside the analysis extent may affect border locations.
- Coverage estimates do not represent demand, capacity, inventory, or real-world delivery eligibility.
- Simulated branch changes do not alter OpenStreetMap or any real business network.
- Browser location is requested only with user permission; the MVP does not persist user coordinates.

## Attribution

Geographic data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License (ODbL). Map and data attribution will be displayed in the application. Data snapshots and any distributed derived databases will follow applicable ODbL requirements. Public map tiles and Overpass endpoints will be used in accordance with their respective usage policies.

TerritoryLab is an independent portfolio project and is not affiliated with any of the brands displayed in the application.

## References

- [D3 Voronoi documentation](https://d3js.org/d3-delaunay/voronoi)
- [D3 Delaunay documentation](https://d3js.org/d3-delaunay/delaunay)
- [OpenStreetMap brand identifiers](https://wiki.openstreetmap.org/wiki/Key:brand:wikidata)
- [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/)
