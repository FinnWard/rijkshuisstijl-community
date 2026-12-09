import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FormFieldErrorMessage } from '.';

describe('FormFieldErrorMessage', () => {
  it('renders a visible element', () => {
    const { container } = render(<FormFieldErrorMessage />);

    const formFieldErrorMessage = container.querySelector(':only-child');

    expect(formFieldErrorMessage).toBeInTheDocument();
    expect(formFieldErrorMessage).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('FormFieldErrorMessage class names', () => {
  it('renders the rhc class name on FormFieldErrorMessage', () => {
    const { container } = render(<FormFieldErrorMessage className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-form-field-error-message');
    expect(element).toHaveClass('utrecht-form-field-error-message');
    expect(element).toHaveClass('custom');
  });
});
