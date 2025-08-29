import { Link } from 'react-router-dom'

function JavaScript2() {
  const changeStyle = () => {
    document.getElementById('demo2').style.fontSize = '35px';
  };

  const resetStyle = () => {
    document.getElementById('demo2').style.fontSize = '';
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/javascript" style={{ textDecoration: 'none', color: '#007bff' }}>← JavaScript Examples</Link>
      </nav>
      
      <h1>JavaScript Example 2</h1>
      <p>Basic JavaScript DOM manipulation - changing CSS styles.</p>
      
      <div style={{ 
        border: '2px solid #9c27b0', 
        borderRadius: '8px', 
        padding: '20px', 
        margin: '20px 0',
        backgroundColor: '#fce4ec'
      }}>
        <h2>What Can JavaScript Do?</h2>
        <p id="demo2">JavaScript can change the style of an HTML element.</p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px', justifyContent: 'center' }}>
          <button 
            type="button" 
            onClick={changeStyle}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#9c27b0',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Change Style
          </button>
          <button 
            type="button" 
            onClick={resetStyle}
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
        <p>This example demonstrates CSS style manipulation:</p>
        <ul>
          <li><code>document.getElementById('demo2')</code> - Selects the element with id 'demo2'</li>
          <li><code>.style.fontSize</code> - Changes the font-size CSS property</li>
          <li>The button uses an <code>onClick</code> event handler to apply the style change</li>
        </ul>
      </div>
    </div>
  );
}

export default JavaScript2;