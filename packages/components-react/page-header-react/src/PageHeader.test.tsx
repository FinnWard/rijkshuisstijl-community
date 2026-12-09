import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { PageHeader } from '.';

describe('PageHeader', () => {
  it('renders a visible element', () => {
    const { container } = render(<PageHeader>hai</PageHeader>);

    const pageHeader = container.querySelector(':only-child');

    expect(pageHeader).toBeInTheDocument();
    expect(pageHeader).toBeVisible();
  });

  it('passes HTML attributes on to the header element', () => {
    render(
      <PageHeader aria-label="Hoofdmenu" data-testid="page-header" id="top">
        hai
      </PageHeader>,
    );

    const header = screen.getByRole('banner', { name: 'Hoofdmenu' });
    expect(header.tagName).toBe('HEADER');
    expect(header).toHaveAttribute('id', 'top');
    expect(header).toHaveAttribute('data-testid', 'page-header');
  });

  it('combines a custom className with the base class', () => {
    render(<PageHeader className="custom-class">hai</PageHeader>);

    expect(screen.getByRole('banner')).toHaveClass('rhc-page-header', 'custom-class');
  });

  it('supports ref', () => {
    const ref = createRef<HTMLElement>();
    render(<PageHeader ref={ref}>hai</PageHeader>);

    expect(ref.current).toBe(screen.getByRole('banner'));
  });
});

afterEach(() => cleanup());
