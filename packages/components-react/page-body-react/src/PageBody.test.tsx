import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PageBody } from '.';

describe('PageBody', () => {
  it('renders a visible element', () => {
    const { container } = render(<PageBody />);

    const pageBody = container.querySelector(':only-child');

    expect(pageBody).toBeInTheDocument();
    expect(pageBody).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('PageBody class names', () => {
  it('renders the rhc class name on PageBody', () => {
    const { container } = render(<PageBody className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-page-body');
    expect(element).toHaveClass('utrecht-page-body');
    expect(element).toHaveClass('custom');
  });
});
