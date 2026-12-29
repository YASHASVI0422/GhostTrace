import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';

function ThrowingComponent(): never {
  throw new Error('Simulated render failure');
}

describe('App foundation view', () => {
  it('renders product identity, tagline, and core color tokens', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'GHOSTTRACE' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Every Trace Tells a Story.')).toBeInTheDocument();
    expect(screen.getByText('#090D14')).toBeInTheDocument();
    expect(screen.getByText('#55D6E8')).toBeInTheDocument();
    expect(screen.getByText('#477BFF')).toBeInTheDocument();
  });

  it('renders an honest empty/scheduled state for backend API', () => {
    render(<App />);
    expect(screen.getByText(/Scheduled \(Phase 1/i)).toBeInTheDocument();
  });
});

describe('ErrorBoundary', () => {
  it('catches rendering errors and shows recovery UI', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ThrowingComponent />
      </ErrorBoundary>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Interface error' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Simulated render failure')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Reload application' }),
    ).toBeInTheDocument();

    spy.mockRestore();
  });
});
