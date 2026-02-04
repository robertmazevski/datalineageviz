import { useState, useCallback, useRef } from 'react';
import type { ParsedData } from '../types';
import { parseCSVFile } from '../utils/csvParser';

interface FileUploadProps {
  onDataParsed: (data: ParsedData) => void;
}

export function FileUpload({ onDataParsed }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.name.endsWith('.csv')) {
        setError('Please upload a CSV file');
        return;
      }

      setError(null);
      setIsLoading(true);

      try {
        const data = await parseCSVFile(file);
        onDataParsed(data);
      } catch (err) {
        setError('Failed to parse CSV file. Please check the format.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    },
    [onDataParsed]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-xl">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          border-2 border-dashed rounded-lg p-12 text-center cursor-pointer
          transition-colors duration-200
          ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 hover:border-gray-400 bg-gray-50'
          }
          ${isLoading ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleInputChange}
          className="hidden"
        />

        <div className="space-y-4">
          <div className="text-4xl">
            {isLoading ? '...' : ''}
          </div>
          <div>
            <p className="text-lg font-medium text-gray-700">
              {isLoading ? 'Processing...' : 'Drop your CSV file here'}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              or click to browse
            </p>
          </div>
        </div>
      </div>

      {error && (
        <p className="mt-3 text-sm text-red-600 text-center">{error}</p>
      )}

      <div className="mt-6 text-sm text-gray-500">
        <p className="font-medium mb-2">Expected CSV format:</p>
        <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
{`source,target,links
TableA,TableB,5
TableB,TableC,3
TableA,,1`}
        </pre>
        <p className="mt-2 text-xs">
          Target and links columns are optional. Empty target creates an isolated node.
        </p>
      </div>
    </div>
  );
}
