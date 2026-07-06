import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CvProvider } from './context/CvContext'
import LandingPage from './pages/LandingPage'
import CvFormPage from './pages/CvFormPage'
import ProfessionPage from './pages/ProfessionPage'
import TemplatePage from './pages/TemplatePage'
import PreviewPage from './pages/PreviewPage'

export default function App() {
  return (
    <CvProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/create" element={<CvFormPage />} />
          <Route path="/create/profession" element={<ProfessionPage />} />
          <Route path="/create/template" element={<TemplatePage />} />
          <Route path="/create/preview" element={<PreviewPage />} />
        </Routes>
      </BrowserRouter>
    </CvProvider>
  )
}
