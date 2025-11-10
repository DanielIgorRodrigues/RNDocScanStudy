import React from 'react';
import { NavigationRoot } from './Navigation';
import { ThemeProvider } from './providers/ThemeProvider;
import { ErrorBoundary } from './components/ErrorBoundary';

export default function App() {
    return (
        <ErrorBoundary>
            <ThemeProvider>
                <NavigationRoot />
            </ThemeProvider>
        </ErrorBoundary>
    );
}
