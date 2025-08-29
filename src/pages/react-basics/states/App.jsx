import { useState } from 'react';
import { Link } from 'react-router-dom'

function App() {
  const [draw, setDraw] = useState("circles");

  const changeDraw = () => {
    if (draw === "circles") setDraw("rects");
    else setDraw("circles");
  }

  return (
    <div className="App">
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/react-basics" style={{ textDecoration: 'none', color: '#007bff' }}>← React Basics</Link>
      </nav>
      
      <h1>States Example</h1>
      <p>Managing component state with useState hook.</p>
      
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <div style={{ fontSize: "18px", marginBottom: "15px" }}>
          {["Drawing", draw].join(" ")}
        </div>
        <button onClick={changeDraw} style={{
          padding: "10px 20px",
          fontSize: "16px",
          backgroundColor: "#2196f3",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Click!
        </button>
      </div>
    </div>
  )
}

export default App;