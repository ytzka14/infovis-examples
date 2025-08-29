import { Link } from 'react-router-dom'
import './App.css';
import Drawing from './components/Drawing';

function App() {
  return (
    <div className="App">
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/react-basics" style={{ textDecoration: 'none', color: '#007bff' }}>← React Basics</Link>
      </nav>
      
      <h1>Components Example</h1>
      <p>Basic React component structure and composition.</p>
      
      {"Hello World!"}
      <div style={{ 
        border: '2px solid #4caf50', 
        borderRadius: '8px', 
        padding: '15px', 
        margin: '20px 0',
        backgroundColor: '#f8fff8'
      }}>
        <div style={{ 
          fontSize: '12px', 
          color: '#2e7d32', 
          marginBottom: '10px', 
          fontWeight: 'bold',
          borderBottom: '1px solid #e8f5e8',
          paddingBottom: '5px'
        }}>
          🧩 Drawing Component (basic component composition)
        </div>
        <Drawing/>
      </div>
    </div>
  );
}

export default App;