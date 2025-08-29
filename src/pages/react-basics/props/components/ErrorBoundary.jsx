import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.log('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ 
          padding: '20px', 
          backgroundColor: '#ffebee', 
          border: '2px solid #f44336',
          borderRadius: '8px',
          margin: '10px 0'
        }}>
          <h3 style={{ color: '#d32f2f', margin: '0 0 10px 0' }}>Component Error Boundary</h3>
          <p style={{ margin: '5px 0', color: '#666' }}>
            This Drawing component crashed, but the error boundary caught it!
          </p>
          <details style={{ marginTop: '10px' }}>
            <summary style={{ cursor: 'pointer', color: '#d32f2f' }}>Error Details</summary>
            <pre style={{ 
              fontSize: '12px', 
              backgroundColor: '#fff', 
              padding: '10px', 
              borderRadius: '4px',
              overflow: 'auto',
              marginTop: '5px'
            }}>
              {this.state.error && this.state.error.toString()}
            </pre>
          </details>
          <button 
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              marginTop: '10px',
              padding: '8px 16px',
              backgroundColor: '#2196f3',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Reset Component
          </button>
        </div>
      );
    }

    return (
      <div style={{
        padding: '10px',
        backgroundColor: '#e8f5e8',
        border: '2px solid #4caf50',
        borderRadius: '8px',
        margin: '10px 0'
      }}>
        <div style={{ 
          fontSize: '14px', 
          color: '#2e7d32', 
          marginBottom: '10px',
          fontWeight: 'bold'
        }}>
          🛡️ Error Boundary: Component is healthy
        </div>
        {this.props.children}
      </div>
    );
  }
}

export default ErrorBoundary;