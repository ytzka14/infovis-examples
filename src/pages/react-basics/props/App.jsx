import { useState } from 'react';
import { Link } from 'react-router-dom'
import './App.css';
import Drawing from './components/Drawing';

function App() {
  const [draw, setDraw] = useState("circles");
  const [how, setHow] = useState("D3");
  return (
    <div className="App">
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/react-basics" style={{ textDecoration: 'none', color: '#007bff' }}>← React Basics</Link>
      </nav>
      
      <h1>Props Example</h1>
      <p>Passing and using props in React components. Try changing the inputs below to see how props affect the Drawing component!</p>
      
      <div style={{ 
        backgroundColor: '#fff3e0', 
        padding: '15px', 
        borderRadius: '8px', 
        margin: '20px 0',
        border: '1px solid #ffb74d'
      }}>
        <h3 style={{ margin: '0 0 15px 0', color: '#f57c00' }}>Interactive Props Controls</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <div>
            <label htmlFor="draw-input" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Draw prop:
            </label>
            <input
              id="draw-input"
              type="text"
              value={draw}
              onChange={(e) => setDraw(e.target.value)}
              style={{ 
                padding: '8px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '14px',
                width: '120px'
              }}
              placeholder="e.g. circles"
            />
          </div>
          <div>
            <label htmlFor="how-input" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              How prop:
            </label>
            <input
              id="how-input"
              type="text"
              value={how}
              onChange={(e) => setHow(e.target.value)}
              style={{ 
                padding: '8px', 
                borderRadius: '4px', 
                border: '1px solid #ccc',
                fontSize: '14px',
                width: '120px'
              }}
              placeholder="e.g. D3"
            />
          </div>
        </div>
        <p style={{ margin: '10px 0 0 0', fontSize: '14px', color: '#666' }}>
          Try values like: "squares", "triangles", "SVG", "Canvas", etc.
        </p>
      </div>
      
      {"Hello World!"}
      <div style={{ 
        border: '2px solid #2196f3', 
        borderRadius: '8px', 
        padding: '15px', 
        margin: '20px 0',
        backgroundColor: '#f8f9ff'
      }}>
        <div style={{ 
          fontSize: '12px', 
          color: '#1976d2', 
          marginBottom: '10px', 
          fontWeight: 'bold',
          borderBottom: '1px solid #e3f2fd',
          paddingBottom: '5px'
        }}>
          🧩 Drawing Component (receives props: draw="{draw}", how="{how}")
        </div>
        <Drawing
          draw={draw}
          how={how}
        />
      </div>
    </div>
  );
}

export default App;