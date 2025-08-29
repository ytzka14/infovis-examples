import { Link } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>InfoVis Examples</h1>
      <p>Welcome to the Information Visualization Examples collection.</p>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Categories</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px', margin: '0 auto' }}>
          <Link 
            to="/javascript" 
            style={{ 
              padding: '15px', 
              backgroundColor: '#fff8dc', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              textDecoration: 'none', 
              color: '#333',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 5px 0' }}>JavaScript Examples</h3>
            <p style={{ margin: 0, color: '#666' }}>Pure JavaScript examples and concepts</p>
          </Link>
          
          <Link 
            to="/react-basics" 
            style={{ 
              padding: '15px', 
              backgroundColor: '#f0fff0', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              textDecoration: 'none', 
              color: '#333',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 5px 0' }}>React Basics</h3>
            <p style={{ margin: 0, color: '#666' }}>Fundamental React concepts and patterns</p>
          </Link>
          
          <Link 
            to="/d3" 
            style={{ 
              padding: '15px', 
              backgroundColor: '#f0f8ff', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              textDecoration: 'none', 
              color: '#333',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 5px 0' }}>D3.js Examples</h3>
            <p style={{ margin: 0, color: '#666' }}>Interactive data visualization examples using D3.js</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default App
