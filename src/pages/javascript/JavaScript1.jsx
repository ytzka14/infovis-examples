import { Link } from 'react-router-dom'

function JavaScript1() {
  const originalText = "JavaScript can change HTML content.";
  
  const changeContent = () => {
    document.getElementById('demo').innerHTML = 'Hello JavaScript!';
  };

  const resetContent = () => {
    document.getElementById('demo').innerHTML = originalText;
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/javascript" style={{ textDecoration: 'none', color: '#007bff' }}>← JavaScript Examples</Link>
      </nav>
      
      <h1>JavaScript Example 1</h1>
      <p>Basic JavaScript DOM manipulation - changing HTML content.</p>
      
      <div style={{ 
        border: '2px solid #ff9800', 
        borderRadius: '8px', 
        padding: '20px', 
        margin: '20px 0',
        backgroundColor: '#fff8e1'
      }}>
        <h2>What Can JavaScript Do?</h2>
        <p id="demo">JavaScript can change HTML content.</p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px', justifyContent: 'center' }}>
          <button 
            type="button" 
            onClick={changeContent}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#ff9800',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Change Content
          </button>
          <button 
            type="button" 
            onClick={resetContent}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Reset
          </button>
        </div>
      </div>
      
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <h3>Code Explanation:</h3>
        <p>This example demonstrates basic DOM manipulation:</p>
        <ul>
          <li><code>document.getElementById('demo')</code> - Selects the element with id 'demo'</li>
          <li><code>.innerHTML</code> - Changes the HTML content inside the element</li>
          <li>The button uses an <code>onClick</code> event handler to trigger the change</li>
        </ul>
      </div>
    </div>
  );
}

export default JavaScript1;