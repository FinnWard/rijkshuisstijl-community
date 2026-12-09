import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { UnorderedListItem } from './UnorderedListItem';

describe('UnorderedListItem', () => {
  it('renders a visible element', () => {
    const { container } = render(<UnorderedListItem />);

    const unorderedListItem = container.querySelector(':only-child');

    expect(unorderedListItem).toBeInTheDocument();
    expect(unorderedListItem).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('UnorderedListItem class names', () => {
  it('renders the rhc class name on UnorderedListItem', () => {
    const { container } = render(
      <ul>
        <UnorderedListItem className="custom" />
      </ul>,
    );
    const element = container.querySelector('li');
    expect(element).toHaveClass('rhc-unordered-list__item');
    expect(element).toHaveClass('utrecht-unordered-list__item');
    expect(element).toHaveClass('custom');
  });
});
