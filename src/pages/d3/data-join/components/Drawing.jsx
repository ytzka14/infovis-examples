import { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';

const Drawing = (props) => {
  const drawingSvg = useRef();
  const colorQueue = useRef(['yellow', 'red', 'green', 'blue']);
  const [clickedButton, setClickedButton] = useState(null); // 'index' or 'name'

  let oldData = [
    {name: 'A', value: 10},
    {name: 'B', value: 20},
    {name: 'C', value: 15}
  ];

  let newData = [
    {name: 'B', value: 10},
    {name: 'C', value: 15},
    {name: 'D', value: 5}
  ];

  const updateChart = (data, keyFunction = null) => {
    const svg = d3.select(drawingSvg.current);
    
    const xScale = d3.scaleBand()
      .domain(data.map(d => d.name))
      .range([0, 300])
      .padding(0.1);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.value)])
      .range([200, 0]);

    // Update bars
    const bars = svg.selectAll(".bar")
      .data(data, keyFunction);
    
    // Collect colors from exiting bars first
    const exitingColors = [];
    bars.exit()
      .each(function() {
        const color = d3.select(this).attr("fill");
        if (color) exitingColors.push(color);
      });
    
    // Return colors to queue immediately (before transitions)
    exitingColors.forEach(color => colorQueue.current.push(color));
    
    // Exit transition
    bars.exit()
      .transition()
      .duration(750)
      .attr("y", 200)
      .attr("height", 0)
      .attr("opacity", 0)
      .remove();
    
    // Enter: take colors from queue with fallback
    const enterBars = bars.enter().append("rect")
      .attr("class", "bar")
      .attr("fill", () => {
        const color = colorQueue.current.shift();
        return color || '#cccccc'; // fallback color if queue is empty
      })
      .attr("x", d => xScale(d.name))
      .attr("y", 200)
      .attr("width", xScale.bandwidth())
      .attr("height", 0)
      .attr("opacity", 0);
    
    // Merge and transition to final positions
    enterBars.merge(bars)
      .transition()
      .duration(750)
      .attr("x", d => xScale(d.name))
      .attr("y", d => yScale(d.value))
      .attr("width", xScale.bandwidth())
      .attr("height", d => 200 - yScale(d.value))
      .attr("opacity", 1);

    // Update labels
    const labels = svg.selectAll(".label")
      .data(data, keyFunction);
    
    // Exit labels with fade out
    labels.exit()
      .transition()
      .duration(750)
      .attr("opacity", 0)
      .remove();
    
    // Enter labels with fade in
    const enterLabels = labels.enter().append("text")
      .attr("class", "label")
      .attr("x", d => xScale(d.name) + xScale.bandwidth() / 2)
      .attr("y", 215)
      .attr("text-anchor", "middle")
      .attr("opacity", 0)
      .text(d => d.name);
    
    // Merge and transition labels
    enterLabels.merge(labels)
      .transition()
      .duration(750)
      .attr("x", d => xScale(d.name) + xScale.bandwidth() / 2)
      .attr("y", 215)
      .attr("opacity", 1)
      .text(d => d.name);
  };

  useEffect(() => {
    const svg = d3.select(drawingSvg.current);
    svg.selectAll("*").remove();
    
    // Reset color queue on mount
    colorQueue.current = ['yellow', 'red', 'green', 'blue'];

    const xScale = d3.scaleBand()
      .domain(oldData.map(d => d.name))
      .range([0, 300])
      .padding(0.1);

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(oldData, d => d.value)])
      .range([200, 0]);

    svg.append("g")
      .attr("transform", "translate(0,200)")
      .call(d3.axisBottom(xScale).tickFormat(""));

    svg.append("g")
      .call(d3.axisLeft(yScale));

    updateChart(oldData);
  }, [])

  const handleUpdateIndex = () => {
    if (clickedButton === null) {
      setClickedButton('index');
      updateChart(newData);
    }
  }

  const handleUpdateName = () => {
    if (clickedButton === null) {
      setClickedButton('name');
      updateChart(newData, d => d.name);
    }
  }

  const handleReset = () => {
    const svg = d3.select(drawingSvg.current);
    // Clear existing bars and labels first
    svg.selectAll(".bar").remove();
    svg.selectAll(".label").remove();
    // Reset color queue
    colorQueue.current = ['yellow', 'red', 'green', 'blue'];
    // Reset button state
    setClickedButton(null);
    // Render fresh
    updateChart(oldData);
  }

  return (
    <div>
      <svg ref={drawingSvg} width={300} height={230}></svg>
      <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button 
          onClick={handleUpdateIndex}
          disabled={clickedButton !== null}
          style={{
            padding: '8px 16px',
            backgroundColor: clickedButton === 'index' ? '#ff5722' : (clickedButton === null ? '#ff5722' : '#cccccc'),
            color: clickedButton === null || clickedButton === 'index' ? 'white' : '#666',
            border: clickedButton === 'index' ? '3px solid #d84315' : 'none',
            borderRadius: '4px',
            cursor: clickedButton === null ? 'pointer' : 'not-allowed',
            fontSize: '14px',
            opacity: clickedButton === null || clickedButton === 'index' ? 1 : 0.6
          }}
        >
          Update with index as key
        </button>
        <button 
          onClick={handleUpdateName}
          disabled={clickedButton !== null}
          style={{
            padding: '8px 16px',
            backgroundColor: clickedButton === 'name' ? '#4caf50' : (clickedButton === null ? '#4caf50' : '#cccccc'),
            color: clickedButton === null || clickedButton === 'name' ? 'white' : '#666',
            border: clickedButton === 'name' ? '3px solid #2e7d32' : 'none',
            borderRadius: '4px',
            cursor: clickedButton === null ? 'pointer' : 'not-allowed',
            fontSize: '14px',
            opacity: clickedButton === null || clickedButton === 'name' ? 1 : 0.6
          }}
        >
          Update with name as key
        </button>
        <button 
          onClick={handleReset}
          style={{
            padding: '8px 16px',
            backgroundColor: '#2196f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Drawing