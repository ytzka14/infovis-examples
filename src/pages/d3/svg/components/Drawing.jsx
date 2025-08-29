import { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';

const Drawing = (props) => {
  const drawingSvg = useRef();
  const [spacing, setSpacing] = useState(30);
  const [radius, setRadius] = useState(10);
  const [yPosition, setYPosition] = useState(30);

  useEffect(() => {
    const svg = d3.select(drawingSvg.current);
    
    // Clear previous circles
    svg.selectAll("*").remove();

    // Create circles with current parameters
    for (let i = 1; i <= 3; i++) {
      svg.append("circle")
        .attr("cx", i * spacing)
        .attr("cy", yPosition)
        .attr("r", radius)
        .attr("fill", "#4CAF50")
        .attr("stroke", "#2E7D32")
        .attr("stroke-width", 2);
    }
  }, [spacing, radius, yPosition]);

  return (
    <div>
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h3>SVG Basics with D3</h3>
        <p>This example shows how D3 creates SVG circles programmatically. Adjust the parameters below to see how they affect the visualization:</p>
        
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '15px', justifyContent: 'center' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Spacing between circles:
            </label>
            <input
              type="range"
              min="20"
              max="50"
              value={spacing}
              onChange={(e) => setSpacing(parseInt(e.target.value))}
              style={{ width: '120px' }}
            />
            <span style={{ marginLeft: '10px', fontSize: '14px' }}>{spacing}px</span>
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Circle radius:
            </label>
            <input
              type="range"
              min="5"
              max="25"
              value={radius}
              onChange={(e) => setRadius(parseInt(e.target.value))}
              style={{ width: '120px' }}
            />
            <span style={{ marginLeft: '10px', fontSize: '14px' }}>{radius}px</span>
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Vertical position:
            </label>
            <input
              type="range"
              min="15"
              max="65"
              value={yPosition}
              onChange={(e) => setYPosition(parseInt(e.target.value))}
              style={{ width: '120px' }}
            />
            <span style={{ marginLeft: '10px', fontSize: '14px' }}>{yPosition}px</span>
          </div>
        </div>
        
        <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
          <strong>Code:</strong> <code>{`svg.append("circle").attr("cx", i * ${spacing}).attr("cy", ${yPosition}).attr("r", ${radius})`}</code>
        </div>
      </div>
      
      <svg 
        ref={drawingSvg} 
        width={200} 
        height={80} 
        style={{ border: '2px solid #333', borderRadius: '4px' }}
      />
    </div>
  );
}

export default Drawing;