import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ errorInfo });
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '40px', background: '#222', color: '#fff', minHeight: '100vh', fontFamily: 'monospace' }}>
                    <h1 style={{ color: 'red' }}>Something went wrong.</h1>
                    <h2>{this.state.error && this.state.error.toString()}</h2>
                    <pre style={{ whiteSpace: 'pre-wrap', background: '#111', padding: '20px', marginTop: '20px' }}>
                        {this.state.errorInfo && this.state.errorInfo.componentStack}
                    </pre>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
