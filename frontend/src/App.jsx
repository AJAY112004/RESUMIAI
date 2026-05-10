import './App.css'
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Uploadcv from './pages/Uploadcv';
import CoverLetter from './pages/CoverLetter';
import ResumeBuilder from './pages/ResumeBuilder';
import CVAnalysisResults from './pages/CVAnalysisResults';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Uploadcv" element={<Uploadcv />} />
      <Route path="/CoverLetter" element={<CoverLetter />} />
      <Route path="/ResumeBuilder" element={<ResumeBuilder />} />
      <Route path="/CVAnalysisResults" element={<CVAnalysisResults />} />
    </Routes>
  )
}

export default App
