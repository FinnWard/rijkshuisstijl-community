import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Toggletip } from '.';

describe('Toggletip', () => {
  it('renders a visible element', () => {
    const { container } = render(<Toggletip />);

    const toggletip = container.querySelector(':only-child');
    expect(toggletip).toBeInTheDocument();
  });

  it('gives the summary a meaningful default accessible name', () => {
    const { container } = render(<Toggletip>Uitleg</Toggletip>);

    const summary = container.querySelector('summary');
    expect(summary).toHaveAccessibleName('Meer informatie');
    expect(summary).not.toHaveAttribute('aria-label', 'tooltip-content');
  });

  it('uses the label prop as accessible name of the summary', () => {
    const { container } = render(<Toggletip label="Uitleg over het BSN">Uitleg</Toggletip>);

    expect(container.querySelector('summary')).toHaveAccessibleName('Uitleg over het BSN');
  });

  it('does not put the label on the details element', () => {
    const { container } = render(<Toggletip label="Uitleg over het BSN">Uitleg</Toggletip>);

    expect(container.querySelector('details')).not.toHaveAttribute('label');
    expect(screen.getByText('Uitleg')).toBeInTheDocument();
  });
});

afterEach(() => cleanup());
