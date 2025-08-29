import { useRef, useEffect } from 'react';

const Drawing = (props) => {
  const drawingSvg = useRef();
  const beforeRenderMsg = useRef();
  const afterRenderMsg = useRef();

  // Capture the ref value before render (during render phase)
  const beforeRenderValue = drawingSvg.current;
  
  // Update the before render message immediately
  if (beforeRenderMsg.current) {
    beforeRenderMsg.current.textContent = `Before render: ${beforeRenderValue}`;
  }

  useEffect(() => {
    // Update the after render message
    if (afterRenderMsg.current) {
      afterRenderMsg.current.textContent = `After render: ${drawingSvg.current}`;
    }
  }, []);

  return (
    <div>
      <div style={{ padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '5px', marginBottom: '20px' }}>
        <h3>useRef Demonstration</h3>
        <p>This shows how <code>useRef</code> values change across the render cycle:</p>
        <div style={{ fontFamily: 'monospace', fontSize: '14px' }}>
          <div ref={beforeRenderMsg}>Before render: {beforeRenderValue}</div>
          <div ref={afterRenderMsg}>After render: (pending...)</div>
        </div>
        <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
          Notice that before render, the ref is <code>undefined</code> because the DOM element hasn't been created yet. 
          After render (in useEffect), it contains the actual DOM element.
        </p>
      </div>
      <svg ref={drawingSvg} width={200} height={100} style={{ border: '1px solid #ccc' }}>
        <text x={100} y={50} textAnchor="middle" fill="#333">SVG Element</text>
      </svg>
T    </div>
  )
}

export default Drawing;