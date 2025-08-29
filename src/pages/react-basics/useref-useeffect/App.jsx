import { Link } from 'react-router-dom'
import Drawing from './components/Drawing';

function App() {
  return (
    <div className="App">
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/react-basics" style={{ textDecoration: 'none', color: '#007bff' }}>← React Basics</Link>
      </nav>
      
      <h1>useRef & useEffect Example</h1>
      <p>DOM references and side effects in React.</p>
      
      <Drawing />
    </div>
  );
}

export default App;
