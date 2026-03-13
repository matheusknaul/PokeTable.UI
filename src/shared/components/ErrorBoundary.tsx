import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Button } from './Button';

interface Props {
    children?: ReactNode;
}

interface State {
    hasError: boolean;
    error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo);
    }

    public render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 max-w-md w-full text-center">
                        <h2 className="text-2xl font-bold text-zinc-100 mb-4">Something went wrong</h2>
                        <p className="text-zinc-400 mb-6 text-sm">
                            We're sorry, but an unexpected error occurred. Please try refreshing the page or navigating back home.
                        </p>
                        {this.state.error && (
                            <div className="bg-black/50 p-4 rounded-md mb-6 overflow-auto text-left whitespace-pre-wrap text-xs font-mono text-red-400">
                                {this.state.error.message}
                            </div>
                        )}
                        <div className="flex justify-center gap-4">
                            <Button onClick={() => window.location.reload()} variant="primary">
                                Refresh Page
                            </Button>
                            <Button onClick={() => window.location.href = '/'} variant="secondary">
                                Go Home
                            </Button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
