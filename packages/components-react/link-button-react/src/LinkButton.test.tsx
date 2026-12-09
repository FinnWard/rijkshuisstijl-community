import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LinkButton } from './LinkButton';

describe('LinkButton', () => {
  it('renders a visible button', () => {
    // Arrange & Act
    render(<LinkButton>test button</LinkButton>);

    // Assert
    expect(screen.getByRole('button')).toBeTruthy();
  });
});

describe('LinkButton class names', () => {
  it('renders the rhc class name on LinkButton', () => {
    const { container } = render(<LinkButton className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-link-button');
    expect(element).toHaveClass('utrecht-link-button');
    expect(element).toHaveClass('custom');
  });
});
