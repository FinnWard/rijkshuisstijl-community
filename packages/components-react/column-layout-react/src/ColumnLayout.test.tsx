import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { ColumnLayout } from './ColumnLayout';

describe('ColumnLayout', () => {
  it('renders a visible element', () => {
    const { container } = render(<ColumnLayout />);
    const columnLayout = container.querySelector(':only-child');
    expect(columnLayout).toBeInTheDocument();
    expect(columnLayout).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('ColumnLayout class names', () => {
  it('renders the rhc class name on ColumnLayout', () => {
    const { container } = render(<ColumnLayout className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-column-layout');
    expect(element).toHaveClass('utrecht-column-layout');
    expect(element).toHaveClass('custom');
  });
});
