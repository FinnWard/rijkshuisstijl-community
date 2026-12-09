import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Fieldset, FieldsetLegend } from '.';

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
});

afterEach(() => cleanup());

describe('Fieldset class names', () => {
  it('renders the rhc class names', () => {
    const { container } = render(<Fieldset disabled invalid section className="custom" legend="Legend" />);
    const fieldset = container.querySelector(':only-child');
    expect(fieldset).toHaveClass('rhc-fieldset');
    expect(fieldset).toHaveClass('rhc-fieldset--section');
    expect(fieldset).toHaveClass('utrecht-form-fieldset--section');
    expect(fieldset).toHaveClass('custom');

    const legend = screen.getByText('Legend');
    expect(legend).toHaveClass('rhc-fieldset__legend--disabled');
    expect(legend).toHaveClass('rhc-fieldset__legend--invalid');
  });

  it('renders the rhc class name on FieldsetLegend', () => {
    render(<FieldsetLegend className="custom">Legend</FieldsetLegend>);
    const legend = screen.getByText('Legend');
    expect(legend).toHaveClass('rhc-fieldset__legend');
    expect(legend).toHaveClass('utrecht-form-fieldset__legend');
    expect(legend).toHaveClass('custom');
  });
});
