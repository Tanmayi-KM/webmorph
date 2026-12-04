import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          className="container"
          style={{
            minHeight: '60vh',
            display: 'grid',
            placeItems: 'center',
            padding: '48px 24px',
          }}
        >
          <div className="cyber-card-static" style={{ padding: 28, maxWidth: 520, textAlign: 'center' }}>
            <AlertTriangle size={32} className="text-orange" style={{ marginBottom: 12 }} />
            <h2 style={{ fontSize: '1.35rem', marginBottom: 8 }}>Workspace Recovery Mode</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 18 }}>
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                if (this.props.onRecover) this.props.onRecover();
              }}
            >
              <RotateCcw size={15} />
              Restore Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
