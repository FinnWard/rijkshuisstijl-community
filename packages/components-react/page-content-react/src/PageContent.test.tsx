import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PageContent } from '.';

describe('PageContent', () => {
  it('renders a visible element', () => {
    const { container } = render(<PageContent />);

    const pageContent = container.querySelector(':only-child');

    expect(pageContent).toBeInTheDocument();
    expect(pageContent).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('PageContent class names', () => {
  it('renders the rhc class name on PageContent', () => {
    const { container } = render(<PageContent className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-page-content');
    expect(element).toHaveClass('utrecht-page-content');
    expect(element).toHaveClass('custom');
  });
});
