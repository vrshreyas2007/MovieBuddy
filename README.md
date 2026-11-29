# MovieBuddy

An interactive weighted undirected user-similarity graph movie recommender and C adjacency-list visualizer.

## Features

- **Dashboard**: Summary metrics (`V`, `E`, selected favourites, top Jaccard match), quick favourite movie toggles, peer similarity table, interactive ego-network graph preview with live C adjacency-list readout, and top recommendations.
- **Explore Movies**: Filterable and searchable 8-title catalog (`Sci-Fi`, `Thriller`, `Drama`, `Action`, `Crime`) with live peer like counts and instant favourite toggling.
- **Community**: Full peer similarity rankings with progress bars, search filtering, and a peer inspection panel showing shared vs. unique favourites.
- **Recommendations**: Candidate unwatched movies ranked by cumulative peer similarity weight, including per-peer score contribution breakdowns.
- **Graph Visualization**: Interactive SVG network of all 6 student vertices (`U01`–`U06`) with minimum weight threshold filters (`> 0.00`, `≥ 0.25`, `≥ 0.40`), clickable nodes, vertex inspector, full C `struct AdjNode*` adjacency-list dump, and weighted edge table.
- **How It Works**: Overview of the C linked-list graph data structure, Jaccard similarity & scoring formulas, time/space complexity table, and a sample-data reset action.

## Graph Model & Scoring

- **Edge Weight (Jaccard Similarity)** between users $u$ and $v$:

  $$w(u, v) = \frac{|\text{Fav}(u) \cap \text{Fav}(v)|}{|\text{Fav}(u) \cup \text{Fav}(v)|}$$

- **Recommendation Score** for an unwatched movie $m$:

  $$\text{score}(u, m) = \sum_{v \in \text{Adj}[u],\, m \in \text{Fav}(v)} w(u, v)$$

User favourite selections persist automatically in `localStorage` and can be restored to defaults from **How It Works → Reset Sample Data**.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4
- **Typography & Icons**: Schibsted Grotesk, Lato, Spline Sans Mono, Material Symbols Outlined

## Getting Started

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000`.

### Other Scripts

- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview the production build
- `npm run lint` — Type-check with `tsc --noEmit`
