import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Drawer } from './Drawer';

describe('Drawer testcases', () => {
  it('should render successfully', () => {
    render(<Drawer open={true} />);
    const drawer = screen.getByRole('dialog');
    expect(drawer).toBeInTheDocument();
  });

  it('should not be visible', () => {
    render(<Drawer open={false} />);
    const drawer = screen.getByRole('dialog', { hidden: true });
    expect(drawer).not.toBeVisible();
  });
});

afterEach(() => cleanup());

describe('Drawer class names', () => {
  it('renders the rhc class name on Drawer', () => {
    const { container } = render(<Drawer className="custom" />);
    const element = container.querySelector('dialog');
    expect(element).toHaveClass('rhc-drawer');
    expect(element).toHaveClass('utrecht-drawer');
    expect(element).toHaveClass('custom');
  });
});
