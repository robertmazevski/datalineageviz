# Data Lineage Visualizer

A web-based application for visualizing data relationships and dependencies. Upload CSV files containing data sources, targets, and link relationships to display them as an interactive graph.

## Features

- **CSV Upload** - Drag-and-drop or click to upload CSV files
- **Interactive Graph** - Pan, zoom, and explore data relationships using Cosmograph
- **Real-time Processing** - Instant parsing and visualization of uploaded data
- **Statistics Display** - View node and link counts at a glance

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Cosmograph (graph visualization)
- PapaParse (CSV parsing)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## CSV Format

The application expects CSV files with the following columns:

| Column | Required | Description |
|--------|----------|-------------|
| source | Yes | The source node name |
| target | No | The target node name (empty creates isolated nodes) |
| links | No | Number of connections (defaults to 1) |

### Example

```csv
source,target,links
TableA,TableB,5
TableB,TableC,3
TableA,TableC,2
TableC,TableD,4
```

This creates a directed graph showing: `TableA → TableB → TableC → TableD`

## Project Structure

```
src/
├── components/
│   ├── FileUpload.tsx        # CSV upload with drag-drop
│   └── GraphVisualization.tsx # Cosmograph visualization
├── pages/
│   ├── LandingPage.tsx       # Home/upload page
│   └── VisualizationPage.tsx # Graph display page
├── utils/
│   └── csvParser.ts          # CSV parsing logic
├── types/
│   └── index.ts              # TypeScript interfaces
└── App.tsx                   # Router setup
```

## License

MIT
