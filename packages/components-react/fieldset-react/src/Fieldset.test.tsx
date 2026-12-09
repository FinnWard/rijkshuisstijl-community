import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Fieldset } from '.';

describe('Fieldset', () => {
  it('renders a visible element', () => {
    const { container } = render(<Fieldset />);

    const fieldset = container.querySelector(':only-child');

    expect(fieldset).toBeInTheDocument();
    expect(fieldset).toBeVisible();
  });

  it('renders a legend when provided', () => {
    render(<Fieldset legend="Test Legend" legendId="test-legend" />);
    const legend = screen.getByText('Test Legend');
    expect(legend).toBeInTheDocument();
  });

  it('applies the correct legend id', () => {
    render(<Fieldset legend="Legend Text" legendId="custom-legend-id" />);
    const legend = screen.getByText('Legend Text');
    expect(legend).toHaveAttribute('id', 'custom-legend-id');
  });

  it('renders children inside the fieldset', () => {
    render(
      <Fieldset>
        <p>Child Element</p>
      </Fieldset>,
    );
    const child = screen.getByText('Child Element');
    expect(child).toBeInTheDocument();
  });

  it('applies the section class when section is true', () => {
    const { container } = render(<Fieldset section />);
    expect(container.firstChild).toHaveClass('utrecht-form-fieldset--section');
  });

  it('applies disabled class to legend when disabled', () => {
    render(<Fieldset disabled legend="Disabled Legend" />);
    const legend = screen.getByText('Disabled Legend');
    expect(legend).toHaveClass('utrecht-form-fieldset__legend--disabled');
  });

  it('applies invalid class to legend when invalid', () => {
    render(<Fieldset invalid legend="Invalid Legend" />);
    const legend = screen.getByText('Invalid Legend');
    expect(legend).toHaveClass('utrecht-form-fieldset__legend--invalid');
  });

  it('sets disabled on the fieldset element', () => {
    render(
      <Fieldset disabled legend="Disabled Legend">
        <input aria-label="Naam" />
      </Fieldset>,
    );
    expect(screen.getByRole('group', { name: 'Disabled Legend' })).toBeDisabled();
    expect(screen.getByRole('textbox', { name: 'Naam' })).toBeDisabled();
  });

  it('does not set disabled on the fieldset element by default', () => {
    render(<Fieldset legend="Legend" />);
    expect(screen.getByRole('group', { name: 'Legend' })).toBeEnabled();
  });

  it('sets aria-invalid on the fieldset element when invalid', () => {
    render(<Fieldset invalid legend="Invalid Legend" />);
    expect(screen.getByRole('group', { name: 'Invalid Legend' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('does not set aria-invalid on the fieldset element when valid', () => {
    render(<Fieldset legend="Legend" />);
    expect(screen.getByRole('group', { name: 'Legend' })).not.toHaveAttribute('aria-invalid');
  });

  it('combines a custom className with the section class', () => {
    const { container } = render(<Fieldset section className="custom-class" />);
    expect(container.firstChild).toHaveClass('utrecht-form-fieldset', 'utrecht-form-fieldset--section', 'custom-class');
  });

  it('supports role="radiogroup" on the fieldset element', () => {
    render(<Fieldset legend="Keuze" role="radiogroup" />);
    expect(screen.getByRole('radiogroup', { name: 'Keuze' }).tagName).toBe('FIELDSET');
  });
});

afterEach(() => cleanup());
