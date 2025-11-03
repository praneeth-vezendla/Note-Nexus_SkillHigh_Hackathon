import { Component } from 'react';

export default class ErrorBoundary extends Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '40px', textAlign: 'center', color: '#721c24', background: '#f8d7da', borderRadius: '8px' }}>
                    <h2>Something went wrong</h2>
                    <p>Please refresh the page or check the console.</p>
                    <button onClick={() => window.location.reload()}>Reload App</button>
                </div>
            );
        }
        return this.props.children;
    }
}