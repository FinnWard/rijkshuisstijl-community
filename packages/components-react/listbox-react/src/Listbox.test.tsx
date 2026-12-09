import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Listbox, ListboxOption, ListboxOptionGroup } from './Listbox';

describe('Listbox', () => {
  it('renders a visible listbox', () => {
    // Arrange & Act
    render(<Listbox />);

    // Assert
    expect(screen.getByRole('listbox')).toBeTruthy();
  });
});

describe('Listbox class names', () => {
  it('renders the rhc class name on Listbox', () => {
    const { container } = render(<Listbox className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-listbox');
    expect(element).toHaveClass('utrecht-listbox');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on ListboxOption', () => {
    const { container } = render(
      <Listbox>
        <ListboxOption className="custom" />
      </Listbox>,
    );
    const element = container.querySelector('[role="option"]');
    expect(element).toHaveClass('rhc-listbox__option');
    expect(element).toHaveClass('utrecht-listbox__option');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on ListboxOptionGroup', () => {
    const { container } = render(
      <Listbox>
        <ListboxOptionGroup className="custom" />
      </Listbox>,
    );
    const element = container.querySelector('[role="group"]');
    expect(element).toHaveClass('rhc-listbox__group');
    expect(element).toHaveClass('utrecht-listbox__group');
    expect(element).toHaveClass('custom');
  });
});
