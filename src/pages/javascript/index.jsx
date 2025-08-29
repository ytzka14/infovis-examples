import { Link } from 'react-router-dom'

function JavaScriptIndex() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>← Back to Home</Link>
      </nav>
      
      <h1>JavaScript Examples</h1>
      <p>Pure JavaScript examples and fundamental concepts.</p>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Available Examples</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '500px' }}>
          <Link 
            to="/javascript/example1"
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
            <h3 style={{ margin: '0 0 5px 0' }}>JavaScript Example 1</h3>
            <p style={{ margin: 0, color: '#666' }}>DOM manipulation - changing HTML content</p>
          </Link>
          
          <Link 
            to="/javascript/example2"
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
            <h3 style={{ margin: '0 0 5px 0' }}>JavaScript Example 2</h3>
            <p style={{ margin: 0, color: '#666' }}>DOM manipulation - changing CSS styles</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default JavaScriptIndex