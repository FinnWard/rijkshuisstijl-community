import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FormFieldSelect } from '.';

describe('FormFieldSelect', () => {
  const defaultProps = {
    label: 'Test Label',
  };
  it('renders a visible element', () => {
    const { container } = render(<FormFieldSelect {...defaultProps} />);

    const formFieldSelect = container.querySelector(':only-child');

    expect(formFieldSelect).toBeInTheDocument();
    expect(formFieldSelect).toBeVisible();
  });

  it('passes required on to the select element', () => {
    render(<FormFieldSelect {...defaultProps} required options={['a', 'b']} />);

    expect(screen.getByRole('combobox', { name: 'Test Label' })).toBeRequired();
  });

  it('does not make the select required by default', () => {
    render(<FormFieldSelect {...defaultProps} options={['a', 'b']} />);

    expect(screen.getByRole('combobox', { name: 'Test Label' })).not.toBeRequired();
  });

  it('does not put required on the form field wrapper', () => {
    const { container } = render(<FormFieldSelect {...defaultProps} required options={['a', 'b']} />);

    expect(container.firstChild).not.toHaveAttribute('required');
  });

  it('links the description to the select', () => {
    render(<FormFieldSelect {...defaultProps} description="Kies een optie" options={['a', 'b']} />);

    expect(screen.getByRole('combobox', { name: 'Test Label' })).toHaveAccessibleDescription('Kies een optie');
  });
});

afterEach(() => cleanup());
