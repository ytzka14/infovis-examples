import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom'
import * as d3 from "d3";
import movie from "../scatterplot/json/movie.json"

function App() {
  const [filteredMovies, setFilteredMovies] = useState([]);
  const scatterplotRef = useRef();
  const width = 600;
  const height = 400;
  const margin = { top: 20, right: 20, bottom: 60, left: 80 };

  const xScale = d3.scaleLinear()
    .domain(d3.extent(movie, d => d.rotten_rating))
    .range([0, width]);

  const yScale = d3.scaleLinear()
    .domain(d3.extent(movie, d => d.us_gross))
    .range([height, 0]);

  const colorScale = d3.scaleOrdinal()
    .domain(['전체관람가', '7세이상', '15세이상', '19세이상'])
    .range(['#3366cc', '#109618', '#ff9900', '#dc3912']);

  useEffect(() => {
    // Parse numeric values
    movie.forEach(d => {
      d.us_gross = parseFloat(d.us_gross);
      d.rotten_rating = parseFloat(d.rotten_rating);
    });

    setFilteredMovies(movie);

    const svg = d3.select(scatterplotRef.current);
    svg.selectAll("*").remove();

    // Create main group
    const g = svg.append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`);

    // Add axes
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);

    g.append('g')
      .attr('class', 'x-axis')
      .attr('transform', `translate(0, ${height})`)
      .call(xAxis);
    
    g.append('g')
      .attr('class', 'y-axis')
      .call(yAxis);

    // Add axis labels
    svg.append('text')
      .attr('class', 'x-label')
      .attr('transform', `translate(${width/2 + margin.left}, ${height + margin.top + 40})`)
      .style('text-anchor', 'middle')
      .style('font-size', '14px')
      .style('fill', '#333')
      .text('Rotten Tomatoes Rating');

    svg.append('text')
      .attr('class', 'y-label')
      .attr('transform', `translate(20, ${height/2 + margin.top}) rotate(-90)`)
      .style('text-anchor', 'middle')
      .style('font-size', '14px')
      .style('fill', '#333')
      .text('US Gross Revenue');

    // Add circles
    const circles = g.selectAll(".dot")
      .data(movie)
      .enter().append("circle")
      .attr("class", "dot")
      .attr("r", 4)
      .attr("cx", d => xScale(d.rotten_rating))
      .attr("cy", d => yScale(d.us_gross))
      .style("fill", d => colorScale(d.rating))
      .style("stroke", "none")
      .style("stroke-width", 2)
      .style("opacity", 0.7);

    // Add brush
    const brush = d3.brush()
      .extent([[0, 0], [width, height]])
      .on("brush end", brushed);

    g.append("g")
      .attr("class", "brush")
      .call(brush);

    function brushed(event) {
      const selection = event.selection;
      
      if (!selection) {
        // No selection - show all movies
        setFilteredMovies(movie);
        circles.style("opacity", 0.7).style("stroke", "none");
      } else {
        // Filter movies based on brush selection
        const [[x0, y0], [x1, y1]] = selection;
        const filtered = movie.filter(d => {
          const x = xScale(d.rotten_rating);
          const y = yScale(d.us_gross);
          return x >= x0 && x <= x1 && y >= y0 && y <= y1;
        });
        
        setFilteredMovies(filtered);
        
        // Update circle opacity and stroke
        circles.style("opacity", d => {
          const x = xScale(d.rotten_rating);
          const y = yScale(d.us_gross);
          const isSelected = x >= x0 && x <= x1 && y >= y0 && y <= y1;
          return isSelected ? 0.9 : 0.1;
        }).style("stroke", d => {
          const x = xScale(d.rotten_rating);
          const y = yScale(d.us_gross);
          const isSelected = x >= x0 && x <= x1 && y >= y0 && y <= y1;
          return isSelected ? "black" : "none";
        });
      }
    }

  }, []);

  return (
    <div className="App">
      <nav style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '5px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginRight: '10px' }}>← Home</Link>
        <span style={{ margin: '0 10px', color: '#666' }}>|</span>
        <Link to="/d3" style={{ textDecoration: 'none', color: '#007bff' }}>← D3 Examples</Link>
      </nav>
      
      <h1>Scatterplot with Brushing and Linking</h1>
      <p>Brush on the scatterplot to filter the table below. The plot shows Rotten Tomatoes rating vs US gross revenue, colored by rating category.</p>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
        <div>
          <svg ref={scatterplotRef} width={width + margin.left + margin.right} height={height + margin.top + margin.bottom}></svg>
        </div>
        
        <div style={{ flex: 1, minWidth: '600px', maxWidth: '800px' }}>
          <h3>Movies ({filteredMovies.length} of {movie.length})</h3>
          <div style={{ 
            maxHeight: '400px', 
            overflowY: 'auto', 
            border: '1px solid #ddd', 
            borderRadius: '4px'
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', tableLayout: 'fixed' }}>
              <thead style={{ backgroundColor: '#f8f9fa', position: 'sticky', top: 0 }}>
                <tr>
                  <th style={{ padding: '8px', textAlign: 'left', borderBottom: '1px solid #ddd', width: '40%' }}>Title</th>
                  <th style={{ padding: '8px', textAlign: 'left', borderBottom: '1px solid #ddd', width: '20%' }}>Genre</th>
                  <th style={{ padding: '8px', textAlign: 'right', borderBottom: '1px solid #ddd', width: '15%' }}>Rating</th>
                  <th style={{ padding: '8px', textAlign: 'right', borderBottom: '1px solid #ddd', width: '12.5%' }}>Rotten</th>
                  <th style={{ padding: '8px', textAlign: 'right', borderBottom: '1px solid #ddd', width: '12.5%' }}>US Gross</th>
                </tr>
              </thead>
              <tbody>
                {filteredMovies.map((movie, i) => (
                  <tr key={i} style={{ backgroundColor: i % 2 === 0 ? '#f8f9fa' : 'white' }}>
                    <td style={{ padding: '6px', borderBottom: '1px solid #eee' }}>{movie.title}</td>
                    <td style={{ padding: '6px', borderBottom: '1px solid #eee' }}>{movie.genre}</td>
                    <td style={{ 
                      padding: '6px', 
                      borderBottom: '1px solid #eee', 
                      textAlign: 'right',
                      color: colorScale(movie.rating)
                    }}>
                      {movie.rating}
                    </td>
                    <td style={{ padding: '6px', borderBottom: '1px solid #eee', textAlign: 'right' }}>
                      {movie.rotten_rating}
                    </td>
                    <td style={{ padding: '6px', borderBottom: '1px solid #eee', textAlign: 'right' }}>
                      {movie.us_gross}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App;