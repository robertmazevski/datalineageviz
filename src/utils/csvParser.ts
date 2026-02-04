import Papa from 'papaparse';
import type { CSVRow, ParsedData } from '../types';

export function parseCSV(csvContent: string): ParsedData {
  const result = Papa.parse<CSVRow>(csvContent, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true,
  });

  const allNodes = new Set<string>();
  const nodesWithLinks = new Set<string>();
  const rows: CSVRow[] = [];
  let linkCount = 0;

  for (const row of result.data) {
    const source = row.source ? String(row.source).trim() : '';
    const target = row.target ? String(row.target).trim() : '';
    const links = Number(row.links) || 1;

    if (!source) continue;

    allNodes.add(source);

    if (target) {
      allNodes.add(target);
      nodesWithLinks.add(source);
      nodesWithLinks.add(target);
      rows.push({ source, target, links });
      linkCount++;
    }
  }

  // Find orphan nodes (sources that appear with no target)
  const orphanNodes = Array.from(allNodes).filter(
    (node) => !nodesWithLinks.has(node)
  );

  return {
    rows,
    orphanNodes,
    nodeCount: allNodes.size,
    linkCount,
  };
}

export function parseCSVFile(file: File): Promise<ParsedData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const csvContent = event.target?.result as string;
      try {
        const parsedData = parseCSV(csvContent);
        resolve(parsedData);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
