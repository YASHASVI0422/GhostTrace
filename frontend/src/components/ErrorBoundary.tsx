import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ShieldAlert } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('GHOSTTRACE UI error boundary caught:', error, errorInfo);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center bg-bg-primary px-6 text-text-primary">
          <div className="w-full max-w-md rounded-xl border border-border-subtle bg-surface p-6 shadow-surface">
            <div className="mb-3 flex items-center gap-2.5 text-status-danger">
              <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h1 className="text-base font-semibold">Interface error</h1>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center rounded-lg border border-border-strong bg-bg-secondary px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
            >
              Reload application
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
