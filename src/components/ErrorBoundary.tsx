import React, { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
  };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-xl bg-surface-container-lowest border border-outline-variant/40 p-6 shadow-sm text-center flex flex-col gap-4">
            <h1 className="font-headline-md text-headline-md font-semibold">
              Something went wrong
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              An unexpected error occurred while rendering the application.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded bg-primary text-on-primary font-label-mono-sm text-label-mono-sm hover:bg-primary/90 transition-colors cursor-pointer self-center"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
