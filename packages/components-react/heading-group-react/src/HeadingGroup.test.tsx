import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { HeadingGroup } from '.';

describe('Heading Group', () => {
  it('renders a visible element', () => {
    const { container } = render(<HeadingGroup />);

    const headingGroup = container.querySelector(':only-child');

    expect(headingGroup).toBeInTheDocument();
    expect(headingGroup).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('HeadingGroup class names', () => {
  it('renders the rhc class name on HeadingGroup', () => {
    const { container } = render(<HeadingGroup className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-heading-group');
    expect(element).toHaveClass('utrecht-heading-group');
    expect(element).toHaveClass('custom');
  });
});
