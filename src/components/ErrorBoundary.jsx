import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Spline or Component Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', textAlign: 'center', color: '#a0a0b0' }}>
          <div style={{ fontSize: '3rem', marginBottom: '10px' }}>👨‍💻</div>
          <h3>3D Scene Not Found or Private</h3>
          <p style={{ fontSize: '0.9rem' }}>Please paste your Spline .splinecode export URL in Hero.jsx</p>
        </div>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
