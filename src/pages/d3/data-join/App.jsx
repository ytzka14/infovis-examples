import { Link } from 'react-router-dom'
import Drawing from './components/Drawing';

function App() {
  return (
    <div>
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/d3" style={{ textDecoration: 'none', color: '#007bff' }}>← D3 Examples</Link>
      </nav>
      
      <h1>Data Join Example</h1>
      <p>Demonstrates D3's data join pattern with enter/exit transitions and color queue management.</p>
      
      <Drawing/>
    </div>
  );
}

export default App;
