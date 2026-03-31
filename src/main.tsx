import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { UserDocs } from './pages/UserDocs.tsx'
import { TechnicalDocs } from './pages/TechnicalDocs.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/docs/user" element={<UserDocs />} />
        <Route path="/docs/technical" element={<TechnicalDocs />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
