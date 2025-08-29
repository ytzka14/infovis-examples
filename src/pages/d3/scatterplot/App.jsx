import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom'
import * as d3 from "d3";
import movie from "./json/movie.json"

function App() {
  const [scaleStyle, setScaleStyle] = useState("naive");
  const [useAxis, setUseAxis] = useState(false);
  const [useColor, setUseColor] = useState(false);
  const [axisPreference, setAxisPreference] = useState(false); // Remember user's axis preference

  const scatterplotRef = useRef();
  const width = 500;
  const height = 500;
  const margin = { top: 20, right: 20, bottom: 60, left: 80 };

  const handleClick = () => {
    const newScaleStyle = scaleStyle === "naive" ? "d3" : "naive";
    setScaleStyle(newScaleStyle);
    
    if (newScaleStyle === "naive") {
      // Turn off axis when switching to naive scale (but remember preference)
      if (useAxis) {
        setAxisPreference(true); // Remember that user had axes on
        setUseAxis(false);
      }
    } else {
      // Switching to D3 scale - restore axis preference
      setUseAxis(axisPreference);
    }
  }

  const handleAxisClick = () => {
    // Only allow toggling axis when using D3 scale
    if (scaleStyle === "d3") {
      const newAxisState = !useAxis;
      setUseAxis(newAxisState);
      setAxisPreference(newAxisState); // Update preference when user manually toggles
    }
  }

  const handleColorClick = () => {
    setUseColor(!useColor);
  }

  const xScale = d3.scaleLinear()
        .domain([
          d3.min(movie, d => d.rotten_rating),
          d3.max(movie, d => d.rotten_rating)
        ])
        .range([0, width]);

  const yScale = d3.scaleLinear()
        .domain([
          d3.min(movie, d => d.us_gross),
          d3.max(movie, d => d.us_gross)
        ])
        .range([height, 0]);

  const scaleX = (d) => {
    if (scaleStyle === "naive") {
      return d.rotten_rating * 2.5;
    } else {
      return xScale(d.rotten_rating);
    }
  }

  const scaleY = (d) => {
    if (scaleStyle === "naive") {
      return d.us_gross / 10;
    } else {
      return yScale(d.us_gross);
    }
  }

  const scaleColor = (d) => {
    if (useColor) {
      const colorScale = d3.scaleOrdinal()
        .domain(['전체관람가', '7세이상', '15세이상', '19세이상'])
        .range(['#3366cc', '#109618', '#ff9900', '#dc3912']);
      return colorScale(d.rating);
    }
    else {
      return "#000";
    }
  }

  useEffect(() => {
    movie.forEach(d => {
      d.us_gross = parseFloat(d.us_gross);
      d.rotten_rating = parseFloat(d.rotten_rating);
    });

    const svg = d3.select(scatterplotRef.current);
    
    // Clear existing content
    svg.selectAll("*").remove();

    // Add axes if needed
    if (useAxis) {
      const xAxis = d3.axisBottom(xScale);
      const yAxis = d3.axisLeft(yScale);

      svg.append('g')
        .attr('transform', `translate(${margin.left}, ${height + margin.top})`)
        .call(xAxis);
      
      svg.append('g')
        .attr('transform', `translate(${margin.left}, ${margin.top})`)
        .call(yAxis);

      // Add axis labels
      svg.append('text')
        .attr('class', 'axis-label')
        .attr('transform', `translate(${width/2 + margin.left}, ${height + margin.top + 40})`)
        .style('text-anchor', 'middle')
        .style('font-size', '14px')
        .style('fill', '#333')
        .text('Rotten Tomatoes Rating');

      svg.append('text')
        .attr('class', 'axis-label')
        .attr('transform', `translate(20, ${height/2 + margin.top}) rotate(-90)`)
        .style('text-anchor', 'middle')
        .style('font-size', '14px')
        .style('fill', '#333')
        .text('US Gross Revenue');
    }

    // Create or update circles with transitions
    const circlesGroup = svg.append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`);

    const circles = circlesGroup.selectAll("circle")
      .data(movie);

    circles.enter()
      .append("circle")
      .attr('r', 3.5)
      .attr('cx', scaleX)
      .attr('cy', scaleY)
      .attr('fill', scaleColor);
  }, []);

  // Update circles when scale changes
  useEffect(() => {
    const svg = d3.select(scatterplotRef.current);
    const circles = svg.selectAll("circle");
    
    circles
      .transition()
      .duration(750)
      .attr('cx', scaleX)
      .attr('cy', scaleY);
  }, [scaleStyle]);

  // Update axes when toggled
  useEffect(() => {
    const svg = d3.select(scatterplotRef.current);
    
    if (useAxis) {
      const xAxis = d3.axisBottom(xScale);
      const yAxis = d3.axisLeft(yScale);

      // Remove existing axes and labels
      svg.selectAll('.axis').remove();
      svg.selectAll('.axis-label').remove();

      // Add new axes
      svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(${margin.left}, ${height + margin.top})`)
        .call(xAxis);
      
      svg.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(${margin.left}, ${margin.top})`)
        .call(yAxis);

      // Add axis labels
      svg.append('text')
        .attr('class', 'axis-label')
        .attr('transform', `translate(${width/2 + margin.left}, ${height + margin.top + 40})`)
        .style('text-anchor', 'middle')
        .style('font-size', '14px')
        .style('fill', '#333')
        .text('Rotten Tomatoes Rating');

      svg.append('text')
        .attr('class', 'axis-label')
        .attr('transform', `translate(20, ${height/2 + margin.top}) rotate(-90)`)
        .style('text-anchor', 'middle')
        .style('font-size', '14px')
        .style('fill', '#333')
        .text('US Gross Revenue');
    } else {
      // Remove axes and labels
      svg.selectAll('.axis').remove();
      svg.selectAll('.axis-label').remove();
    }
  }, [useAxis]);

  // Update colors when toggled
  useEffect(() => {
    const svg = d3.select(scatterplotRef.current);
    const circles = svg.selectAll("circle");
    
    circles
      .transition()
      .duration(500)
      .attr('fill', scaleColor);
  }, [useColor]);

  return (
    <div className="App">
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/d3" style={{ textDecoration: 'none', color: '#007bff' }}>← D3 Examples</Link>
      </nav>
      
      <h1>Scatterplot Example</h1>
      <p>Interactive scatterplot visualization with toggleable scaling, axes, and colors.</p>
      
      <svg ref={scatterplotRef} width={width + margin.left + margin.right} height={height + margin.top + margin.bottom}></svg>
      <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button 
          onClick={handleClick}
          style={{
            minWidth: '140px',
            padding: '8px 16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {`To ${scaleStyle === "naive" ? "D3" : "Naive"} Scale`}
        </button>
        <button 
          onClick={handleAxisClick} 
          disabled={scaleStyle === "naive"}
          style={{ 
            minWidth: '200px',
            width: '200px',
            backgroundColor: scaleStyle === "naive" ? '#cccccc' : '#007bff',
            color: scaleStyle === "naive" ? '#666' : 'white',
            cursor: scaleStyle === "naive" ? 'not-allowed' : 'pointer',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            textAlign: 'center'
          }}
        >
          {scaleStyle === "naive" ? "Axes (Need D3 Scale)" : `${useAxis ? "Hide" : "Show"} Axes`}
        </button>
        <button 
          onClick={handleColorClick}
          style={{
            minWidth: '120px',
            padding: '8px 16px',
            backgroundColor: '#fd7e14',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {`${useColor ? "Hide" : "Show"} Colors`}
        </button>
      </div>
    </div>
  )
}

export default App;