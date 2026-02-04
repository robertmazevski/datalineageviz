import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { VisualizationPage } from './pages/VisualizationPage';
import type { ParsedData } from './types';

function App() {
  const [parsedData, setParsedData] = useState<ParsedData | null>(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage onDataLoaded={setParsedData} />} />
        <Route path="/visualize" element={<VisualizationPage data={parsedData} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
