import React from 'react';

interface State {
  error: Error | null;
  info: { componentStack: string } | null;
}

export class ErrorBoundary extends React.Component<{
  children: React.ReactNode;
}, State> {
  constructor(props: any) {
    super(props);
    this.state = { error: null, info: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: any) {
    console.error('ErrorBoundary caught error:', error, info);
    this.setState({ error, info });
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-3xl w-full bg-slate-900/90 text-slate-100 p-6 rounded-lg border border-red-600">
            <h2 className="text-xl font-semibold text-red-400 mb-2">An error occurred while rendering the app</h2>
            <p className="text-sm text-slate-300 mb-4">The error has been logged to the console. You can also view the stack below:</p>
            <pre className="text-xs max-h-64 overflow-auto bg-slate-800 p-3 rounded">{this.state.error?.stack ?? String(this.state.error)}</pre>
          </div>
        </div>
      );
    }

    return this.props.children as React.ReactNode;
  }
}

export default ErrorBoundary;
