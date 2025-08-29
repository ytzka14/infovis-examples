import { Link } from 'react-router-dom'
import Drawing from './components/Drawing';

function App() {
  return (
    <div className="App">
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/d3" style={{ textDecoration: 'none', color: '#007bff' }}>← D3 Examples</Link>
      </nav>
      
      <h1>SVG Basics Example</h1>
      <p>Basic SVG elements and manipulation with D3.</p>
      
      <Drawing />
    </div>
  );
}

export default App;
