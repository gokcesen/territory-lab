# TerritoryLab

**Explore locations. Understand proximity. Analyze territories.**

TerritoryLab is a map-first geospatial discovery and analytics application for exploring physical branch networks. Search for a brand, choose a location, discover nearby branches, and visualize how their geographic territories change across different scenarios.

The project combines real-world OpenStreetMap data, interactive mapping, and computational geometry in a modern React application, with a planned Python and PostgreSQL backend.

> **Status:** In active development. Brand search, interactive mapping, branch selection, and local data extraction are implemented. The initial release focuses on Berlin, Germany.

## Problem

Traditional store locators show nearby branches as individual points. TerritoryLab goes further by showing how those locations partition geographic space, which branch is closest to a selected location, and how the network changes when branches are added or removed.

The application is not limited to food delivery. It can be used to explore restaurant chains, fashion retailers, supermarkets, coffee shops, and other businesses with multiple physical locations.

## Example workflow

1. Search for a brand, such as Zara, McDonald's, IKEA, or Starbucks.
2. View matching branches on an interactive map.
3. Use your current location (with permission) or select a point on the map.
4. Discover the nearest branch and a ranked list of nearby alternatives.
5. Enable the Voronoi layer to inspect geometric proximity territories.
6. Optionally inspect coverage within a selected distance or simulate a change to the branch network.

## Roadmap

### Phase 1 — Frontend MVP

- [x] Brand search across supported retail and restaurant categories.
- [x] Interactive map with real branch locations in Berlin.
- [x] Branch listing, selection, and animated map navigation.
- [x] Responsive dashboard with loading, empty, and error states.
- [x] Local, reproducible OpenStreetMap data snapshot.
- [x] Shared client state with React Context.
- [x] Data retrieval and caching with TanStack Query.
- [x] Reusable UI components documented with Storybook.
- [ ] Bidirectional map and branch selection.
- [ ] Browser geolocation and manual location selection.
- [ ] Nearest-branch discovery and distance-based ranking.
- [ ] Voronoi territory visualization.

### Phase 2 — Spatial analytics

- [ ] Delaunay triangulation to explore geometric branch adjacency.
- [ ] Configurable coverage radius and uncovered-area visualization.
- [ ] Simulated branch additions and closures with recalculated territories.
- [ ] Network metrics and before/after comparisons.
- [ ] Unit tests for spatial algorithms and user interactions.

### Phase 3 — Backend and persistence

- [ ] FastAPI endpoints for dynamic brand and branch discovery.
- [ ] PostgreSQL with PostGIS for spatial storage, indexing, and queries.
- [ ] Automated ETL pipeline and periodic data refreshes.
- [ ] Data validation, deduplication, and address enrichment.
- [ ] Database migrations, backend tests, Docker Compose, and CI.
- [ ] Free-tier deployment.
- [ ] Expansion to additional cities.

## Spatial methodology

A Voronoi diagram partitions a plane into cells around a set of points. In TerritoryLab, each point represents a branch of the selected brand. Every location inside a cell is geometrically closest to that cell's branch, under the chosen distance metric.

For a selected location `x` and branch locations `p_i`, the nearest branch is defined as:

```text
nearest(x) = argmin_i distance(x, p_i)
```

The planned implementation uses `d3-delaunay` to construct Voronoi cells and perform nearest-site queries. Geographic coordinates will be transformed into a suitable local metric coordinate system before planar calculations.

The same distance metric will be used for nearest-branch ranking. Geometries will be transformed back into geographic coordinates for rendering. Cells will be clipped to a defined analysis extent, and results will depend on the available branch dataset.

Delaunay triangulation provides a complementary view of spatial adjacency. Its edges are geometric relationships, not roads or delivery routes. Coverage-radius analysis is a separate layer that can overlap between branches, unlike Voronoi cells.

## Architecture

```mermaid
flowchart TD
    U[User] --> F[React + TypeScript dashboard]
    F --> M[React Leaflet map]
    F -. Planned .-> G[Spatial analysis module]
    G --> V[d3-delaunay / Turf.js / Proj4js]
    F --> Q[TanStack Query]
    Q --> D[Local branch dataset]
    Q -. Phase 3 .-> A[FastAPI REST API]
    A --> P[(PostgreSQL + PostGIS)]
    O[OpenStreetMap / Geofabrik] --> I[Python ETL pipeline]
    I --> D
    I -. Phase 3 .-> P
```

The frontend is implemented first, with data access and geometry separated from presentation. React Context manages shared client state, while TanStack Query manages data retrieval and caching.

The local dataset can later be replaced by a REST API without changing the core map and dashboard components.

## Geospatial data strategy

TerritoryLab initially used the Overpass API to retrieve live OpenStreetMap data. Public endpoint congestion, gateway errors, and unpredictable response times motivated a transition to downloadable Geofabrik datasets.

The Overpass integration is retained for experimentation but is no longer required for normal application usage.

### ETL pipeline

The current pipeline processes regional `.osm.pbf` files using Python and Osmium:

- **Extract:** Download regional OpenStreetMap data from Geofabrik.
- **Transform:** Filter businesses, normalize brand names, extract coordinates and addresses, and exclude explicitly inactive locations.
- **Load:** Export processed records to a local JSON dataset.

The initial Berlin dataset contains 187 OSM records across six brands: IKEA, Zara, McDonald's, Starbucks, Espresso House, and dm.

These records are not yet independently verified or deduplicated.

### Future improvements

The pipeline will evolve to load processed data into PostgreSQL with PostGIS, supporting dynamic brand discovery without a hardcoded brand list.

Planned data quality and enrichment improvements include:

- Duplicate detection across OSM elements.
- Coordinate and business status validation.
- Reverse geocoding for missing addresses.
- Brand normalization and alias resolution.
- Automated data refreshes.

Branches with missing addresses are retained because their coordinates remain valuable for spatial analysis.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS |
| UI components | CVA, Radix UI, Lucide |
| State management | React Context, TanStack Query |
| Mapping | Leaflet, React Leaflet, OpenStreetMap |
| Data ingestion | Geofabrik, Python, Osmium |
| Spatial analysis (planned) | d3-delaunay, Turf.js, Proj4js, GeoJSON |
| Analytics UI (planned) | Recharts |
| Backend (planned) | Python, FastAPI, Pydantic, SQLAlchemy |
| Database (planned) | PostgreSQL, PostGIS, Alembic |
| Testing and documentation | Vitest, Storybook, Playwright |
| Code quality | ESLint, Prettier |
| Infrastructure (planned) | Docker Compose, GitHub Actions |

Dependencies are introduced incrementally as features are implemented.

## Repository structure

```text
territory-lab/
├── frontend/
│   ├── .storybook/
│   ├── src/
│   │   ├── components/   # Shared UI and layout components
│   │   ├── features/     # Branch discovery and mapping
│   │   ├── hooks/        # Custom React hooks
│   │   ├── context/      # Shared application state
│   │   ├── lib/          # Utilities and configuration
│   │   ├── types/        # TypeScript domain models
│   │   └── data/         # Processed development datasets
│   └── package.json
├── scripts/
│   ├── data/             # Raw OSM data (gitignored)
│   └── extract_branches.py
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

Open the local URL printed by Vite.

### Data extraction

Python is required only when regenerating the local dataset.

From the repository root:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install osmium

mkdir -p scripts/data

curl -fL \
  https://download.geofabrik.de/europe/germany/berlin-latest.osm.pbf \
  -o scripts/data/berlin-latest.osm.pbf

python scripts/extract_branches.py
```

The script generates `frontend/src/data/berlinBranches.json`.

### Testing and validation

From the frontend directory:

```bash
npm run format:check
npm run lint
npm run build
npx vitest run
```

Start Storybook:

```bash
npm run storybook
```

Backend setup and test commands will be documented when those components are implemented.

## Deployment strategy

The project targets a zero-cost portfolio deployment using free hosting tiers:

- Vercel for the React frontend and FastAPI backend.
- Neon PostgreSQL with PostGIS for spatial data storage.
- Geofabrik for open geospatial datasets.

Only processed business records will be uploaded to the hosted database. Free-tier limits and infrastructure requirements will be evaluated before deployment.

## Data sources and limitations

Branch data is sourced from [OpenStreetMap](https://www.openstreetmap.org/) through [Geofabrik](https://download.geofabrik.de/) datasets.

Data may be incomplete, outdated, inconsistently tagged, or duplicated. A search result does not guarantee that a branch is open or currently operating.

- Proximity is geometric, not travel time or road-network distance.
- Voronoi territories are analytical regions, not official service or delivery areas.
- Results are relative to the branches included in the dataset.
- Coverage estimates do not represent demand, capacity, inventory, or real-world delivery eligibility.
- Simulated branch changes do not alter OpenStreetMap or any real business network.
- Browser location will be requested only with user permission and will not be persisted in the MVP.

## Attribution

Geographic data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the Open Database License (ODbL).

Map attribution and distributed data snapshots will follow applicable ODbL requirements. Public map tiles and Overpass endpoints will be used in accordance with their respective usage policies.

TerritoryLab is an independent portfolio project and is not affiliated with any of the brands displayed in the application.

## References

- [D3 Voronoi documentation](https://d3js.org/d3-delaunay/voronoi)
- [D3 Delaunay documentation](https://d3js.org/d3-delaunay/delaunay)
- [Geofabrik downloads](https://download.geofabrik.de/)
- [Pyosmium documentation](https://docs.osmcode.org/pyosmium/latest/)
- [OpenStreetMap brand identifiers](https://wiki.openstreetmap.org/wiki/Key:brand:wikidata)
- [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/)
