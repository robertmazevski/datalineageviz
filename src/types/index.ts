export interface CSVRow {
  source: string;
  target?: string;
  links?: number;
}

export interface ParsedData {
  rows: CSVRow[];
  orphanNodes: string[];  // Nodes with no target (isolated sources)
  nodeCount: number;
  linkCount: number;
}
