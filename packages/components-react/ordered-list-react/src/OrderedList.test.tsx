import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { OrderedList, OrderedListItem } from './OrderedList';

describe('OrderedList', () => {
  it('renders a visible element', () => {
    const { container } = render(<OrderedList />);

    const orderedList = container.querySelector(':only-child');

    expect(orderedList).toBeInTheDocument();
    expect(orderedList).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('OrderedList class names', () => {
  it('renders the rhc class name on OrderedList', () => {
    const { container } = render(<OrderedList className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-ordered-list');
    expect(element).toHaveClass('utrecht-ordered-list');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on OrderedListItem', () => {
    const { container } = render(
      <OrderedList>
        <OrderedListItem className="custom" />
      </OrderedList>,
    );
    const element = container.querySelector('li');
    expect(element).toHaveClass('rhc-ordered-list__item');
    expect(element).toHaveClass('utrecht-ordered-list__item');
    expect(element).toHaveClass('custom');
  });
});
