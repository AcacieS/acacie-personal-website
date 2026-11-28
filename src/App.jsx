import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FolioShell from './components/layout/FolioShell';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<FolioShell />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
