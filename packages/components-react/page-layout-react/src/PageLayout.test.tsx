import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PageLayout } from '.';

describe('PageLayout', () => {
  it('renders a visible element', () => {
    const { container } = render(<PageLayout />);

    const pageLayout = container.querySelector(':only-child');

    expect(pageLayout).toBeInTheDocument();
    expect(pageLayout).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('PageLayout class names', () => {
  it('renders the rhc class name on PageLayout', () => {
    const { container } = render(<PageLayout className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-page-layout');
    expect(element).toHaveClass('utrecht-page-layout');
    expect(element).toHaveClass('custom');
  });
});
