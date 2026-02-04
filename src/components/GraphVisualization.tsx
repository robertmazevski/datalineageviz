import { useEffect, useState, useRef } from 'react';
import {
  Cosmograph,
  CosmographProvider,
  useCosmograph,
} from '@cosmograph/react';
import type { CosmographConfig, CosmographRef } from '@cosmograph/react';
import type { ParsedData } from '../types';

interface GraphVisualizationProps {
  data: ParsedData;
}

function ZoomControls() {
  const { cosmograph } = useCosmograph();

  const handleZoomIn = () => {
    if (cosmograph) {
      const currentZoom = cosmograph.getZoomLevel() ?? 1;
      cosmograph.setZoomLevel(currentZoom * 1.5, 300);
    }
  };

  const handleZoomOut = () => {
    if (cosmograph) {
      const currentZoom = cosmograph.getZoomLevel() ?? 1;
      cosmograph.setZoomLevel(currentZoom / 1.5, 300);
    }
  };

  const handleFitView = () => {
    if (cosmograph) {
      cosmograph.fitView(500);
    }
  };

  return (
    <div className="absolute top-4 right-4 flex flex-col gap-2">
      <button
        onClick={handleZoomIn}
        className="w-10 h-10 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center justify-center text-xl font-bold shadow-lg"
        title="Zoom In"
      >
        +
      </button>
      <button
        onClick={handleZoomOut}
        className="w-10 h-10 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center justify-center text-xl font-bold shadow-lg"
        title="Zoom Out"
      >
        -
      </button>
      <button
        onClick={handleFitView}
        className="w-10 h-10 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center justify-center text-sm font-medium shadow-lg"
        title="Fit View"
      >
        Fit
      </button>
    </div>
  );
}

export function GraphVisualization({ data }: GraphVisualizationProps) {
  const [config, setConfig] = useState<CosmographConfig | null>(null);
  const cosmographRef = useRef<CosmographRef>(null);

  useEffect(() => {
    // Collect all unique node IDs
    const allNodeIds = new Set<string>();
    for (const row of data.rows) {
      allNodeIds.add(row.source);
      if (row.target) allNodeIds.add(row.target);
    }
    for (const orphan of data.orphanNodes) {
      allNodeIds.add(orphan);
    }

    // Create points with index
    const nodeIdToIndex = new Map<string, number>();
    const points = Array.from(allNodeIds).map((id, index) => {
      nodeIdToIndex.set(id, index);
      return { id, index };
    });

    // Create links
    const links = data.rows.map((row) => ({
      source: row.source,
      target: row.target!,
      sourceidx: nodeIdToIndex.get(row.source)!,
      targetidx: nodeIdToIndex.get(row.target!)!,
    }));

    setConfig({
      points,
      links,
      pointIdBy: 'id',
      pointIndexBy: 'index',
      pointLabelBy: 'id',
      linkSourceBy: 'source',
      linkTargetBy: 'target',
      linkSourceIndexBy: 'sourceidx',
      linkTargetIndexBy: 'targetidx',
      backgroundColor: '#1e293b',
    });
  }, [data]);

  if (!config) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-800">
        <p className="text-slate-400">Loading visualization...</p>
      </div>
    );
  }

  return (
    <CosmographProvider>
      <div className="w-full h-full relative">
        <Cosmograph ref={cosmographRef} {...config} />
        <ZoomControls />
      </div>
    </CosmographProvider>
  );
}
