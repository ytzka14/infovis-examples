import { Link } from 'react-router-dom'

function D3Index() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>← Back to Home</Link>
      </nav>
      
      <h1>D3.js Examples</h1>
      <p>Interactive data visualization examples using D3.js library.</p>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Available Examples</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '500px' }}>
          <Link 
            to="/d3/svg"
            style={{ 
              padding: '15px', 
              backgroundColor: '#f8f9fa', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              textDecoration: 'none', 
              color: '#333',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 5px 0' }}>SVG Basics</h3>
            <p style={{ margin: 0, color: '#666' }}>Basic SVG elements and manipulation with D3</p>
          </Link>
          
          <Link 
            to="/d3/data-join"
            style={{ 
              padding: '15px', 
              backgroundColor: '#f8f9fa', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              textDecoration: 'none', 
              color: '#333',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 5px 0' }}>Data Join</h3>
            <p style={{ margin: 0, color: '#666' }}>Demonstrates D3's data join pattern with enter/exit transitions</p>
          </Link>
          
          <Link 
            to="/d3/scatterplot"
            style={{ 
              padding: '15px', 
              backgroundColor: '#f8f9fa', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              textDecoration: 'none', 
              color: '#333',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 5px 0' }}>Scatterplot</h3>
            <p style={{ margin: 0, color: '#666' }}>Interactive scatterplot visualization with data points</p>
          </Link>
          
          <Link 
            to="/d3/scatterplot-brushing"
            style={{ 
              padding: '15px', 
              backgroundColor: '#f8f9fa', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              textDecoration: 'none', 
              color: '#333',
              display: 'block'
            }}
          >
            <h3 style={{ margin: '0 0 5px 0' }}>Scatterplot with Brushing</h3>
            <p style={{ margin: 0, color: '#666' }}>Scatterplot with brush selection linked to a data table</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default D3Index