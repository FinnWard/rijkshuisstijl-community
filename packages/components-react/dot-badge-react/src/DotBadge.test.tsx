import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DotBadge } from './DotBadge';

describe('DotBadge', () => {
  it('renders without crashing', () => {
    render(<DotBadge label="test" />);
    const dotBadge = screen.getByRole('status');
    expect(dotBadge).toBeInTheDocument();
  });
  it('applies correct screen reader label', () => {
    render(<DotBadge label="test" />);
    const dotBadgeLabel = screen.getByTestId('rhc-dot-badge__sr-label');
    expect(dotBadgeLabel).toHaveTextContent('test');
  });
  it('applies correct role', () => {
    render(<DotBadge label="test" role="status" />);
    const dotBadge = screen.getByRole('status');
    expect(dotBadge).toHaveAttribute('role', 'status');
  });
  it('uses role="status" by default', () => {
    const { container } = render(<DotBadge label="test" />);
    expect(container.firstChild).toHaveAttribute('role', 'status');
  });
  it('allows the role to be overridden', () => {
    const { container } = render(<DotBadge label="test" role="img" />);
    expect(container.firstChild).toHaveAttribute('role', 'img');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
  it('allows the role to be removed with role={null}', () => {
    const { container } = render(<DotBadge label="test" role={null} />);
    expect(container.firstChild).not.toHaveAttribute('role');
  });
  it('combines a custom className with the base class', () => {
    const { container } = render(<DotBadge className="custom-class" label="test" />);
    expect(container.firstChild).toHaveClass('rhc-dot-badge', 'custom-class');
  });
});

afterEach(() => cleanup());
