import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Body } from './Body';

describe('Body', () => {
  it('renders a visible element', () => {
    const { container } = render(<Body Component="div" />);

    const body = container.querySelector(':only-child');

    expect(body).toBeInTheDocument();
    expect(body).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('Body class names', () => {
  it('renders the rhc class name on Body', () => {
    const { container } = render(<Body Component="div" className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-body');
    expect(element).toHaveClass('utrecht-body');
    expect(element).toHaveClass('custom');
  });
});
