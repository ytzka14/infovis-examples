import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

// Category index pages
import D3Index from './pages/d3/index.jsx'
import JavaScriptIndex from './pages/javascript/index.jsx'
import ReactBasicsIndex from './pages/react-basics/index.jsx'

// JavaScript examples
import JavaScript1 from './pages/javascript/JavaScript1.jsx'
import JavaScript2 from './pages/javascript/JavaScript2.jsx'

// Individual project pages
import D3DataJoin from './pages/d3/data-join/App.jsx'
import D3Scatterplot from './pages/d3/scatterplot/App.jsx'
import D3ScatterplotBrushing from './pages/d3/scatterplot-brushing/App.jsx'
import D3SVG from './pages/d3/svg/App.jsx'
import ReactComponents from './pages/react-basics/components/App.jsx'
import ReactProps from './pages/react-basics/props/App.jsx'
import ReactStates from './pages/react-basics/states/App.jsx'
import ReactUseRefEffect from './pages/react-basics/useref-useeffect/App.jsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        
        {/* Category pages */}
        <Route path="/d3" element={<D3Index />} />
        <Route path="/javascript" element={<JavaScriptIndex />} />
        <Route path="/react-basics" element={<ReactBasicsIndex />} />
        
        {/* D3 examples */}
        <Route path="/d3/data-join" element={<D3DataJoin />} />
        <Route path="/d3/scatterplot" element={<D3Scatterplot />} />
        <Route path="/d3/scatterplot-brushing" element={<D3ScatterplotBrushing />} />
        <Route path="/d3/svg" element={<D3SVG />} />
        
        {/* React examples */}
        <Route path="/react-basics/components" element={<ReactComponents />} />
        <Route path="/react-basics/props" element={<ReactProps />} />
        <Route path="/react-basics/states" element={<ReactStates />} />
        <Route path="/react-basics/useref-useeffect" element={<ReactUseRefEffect />} />
        
        {/* JavaScript examples */}
        <Route path="/javascript/example1" element={<JavaScript1 />} />
        <Route path="/javascript/example2" element={<JavaScript2 />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
