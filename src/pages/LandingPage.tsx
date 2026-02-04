import { useNavigate } from 'react-router-dom';
import { FileUpload } from '../components/FileUpload';
import type { ParsedData } from '../types';

interface LandingPageProps {
  onDataLoaded: (data: ParsedData) => void;
}

export function LandingPage({ onDataLoaded }: LandingPageProps) {
  const navigate = useNavigate();

  const handleDataParsed = (data: ParsedData) => {
    onDataLoaded(data);
    navigate('/visualize');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">
          Data Lineage Visualizer
        </h1>
        <p className="text-slate-400">
          Upload a CSV file to visualize data relationships
        </p>
      </div>

      <FileUpload onDataParsed={handleDataParsed} />
    </div>
  );
}
