import { useNavigate } from 'react-router-dom';
import { GraphVisualization } from '../components/GraphVisualization';
import type { ParsedData } from '../types';

interface VisualizationPageProps {
  data: ParsedData | null;
}

export function VisualizationPage({ data }: VisualizationPageProps) {
  const navigate = useNavigate();

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white mb-4">No data loaded</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Upload a file
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-slate-900 flex flex-col">
      <div className="flex items-center justify-between p-4 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-semibold text-white">Data Lineage</h1>
          <div className="flex gap-4 text-sm text-slate-400">
            <span>{data.nodeCount} nodes</span>
            <span>{data.linkCount} links</span>
          </div>
        </div>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
        >
          Upload new file
        </button>
      </div>

      <div className="flex-1">
        <GraphVisualization data={data} />
      </div>
    </div>
  );
}
