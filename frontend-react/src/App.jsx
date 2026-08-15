import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import WorkspacePage from './pages/WorkspacePage'; // We build this in Phase 2

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-bgMain font-sans selection:bg-accentRed">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/workspace" element={<WorkspacePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;