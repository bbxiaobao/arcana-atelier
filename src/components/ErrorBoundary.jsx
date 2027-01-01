import { Component } from 'react';
import { resetAllState } from '../utils/storage.js';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error captured so the app can present a calm recovery screen instead of a blank page.
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  handleResetAndReload = () => {
    resetAllState();
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="main-content" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
          <section className="sheet" style={{ maxWidth: '460px', textAlign: 'center' }}>
            <div className="eyebrow">The Arcana Atelier</div>
            <h1 className="display-heading" style={{ fontSize: '1.45rem', marginTop: '0.35rem' }}>
              A Card Slipped Off the Table
            </h1>
            <p style={{ color: 'var(--ink-secondary)', margin: '0.6rem 0 1.2rem' }}>
              Something unexpected interrupted this view. Try reloading first—your saved notes and
              postcards stay safely on your device unless you choose to clear them.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary btn-sm" onClick={this.handleRetry}>
                Try Again
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={this.handleResetAndReload}>
                Reset Saved Ledger
              </button>
            </div>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
