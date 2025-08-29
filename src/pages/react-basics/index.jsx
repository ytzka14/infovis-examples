import { Link } from 'react-router-dom'

function ReactBasicsIndex() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>← Back to Home</Link>
      </nav>
      
      <h1>React Basics</h1>
      <p>Fundamental React concepts and patterns for building interactive UIs.</p>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Available Examples</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '500px' }}>
          <Link 
            to="/react-basics/components"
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
            <h3 style={{ margin: '0 0 5px 0' }}>Components</h3>
            <p style={{ margin: 0, color: '#666' }}>Basic React component structure and composition</p>
          </Link>
          
          <Link 
            to="/react-basics/props"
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
            <h3 style={{ margin: '0 0 5px 0' }}>Props</h3>
            <p style={{ margin: 0, color: '#666' }}>Passing and using props in React components</p>
          </Link>
          
          <Link 
            to="/react-basics/states"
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
            <h3 style={{ margin: '0 0 5px 0' }}>States</h3>
            <p style={{ margin: 0, color: '#666' }}>Managing component state with useState hook</p>
          </Link>
          
          <Link 
            to="/react-basics/useref-useeffect"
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
            <h3 style={{ margin: '0 0 5px 0' }}>useRef & useEffect</h3>
            <p style={{ margin: 0, color: '#666' }}>DOM references and side effects in React</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ReactBasicsIndex