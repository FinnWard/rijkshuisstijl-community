import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FormField } from '.';

describe('FormField', () => {
  const defaultProps = {
    label: 'Test Label',
    input: <input data-testid="form-input" />,
    statusId: 'status-id',
    errorMessageId: 'error-message-id',
    descriptionId: 'description-id',
  };

  it('renders a visible element', () => {
    const { container } = render(<FormField {...defaultProps} />);
    const formField = container.querySelector(':only-child');
    expect(formField).toBeInTheDocument();
    expect(formField).toBeVisible();
  });

  it('renders the description when provided', () => {
    render(<FormField {...defaultProps} description="Test Description" />);
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('does not render error message when valid', () => {
    render(<FormField {...defaultProps} errorMessage="Error occurred" invalid={false} />);
    expect(screen.queryByText('Error occurred')).not.toBeInTheDocument();
  });

  it('renders error message when invalid', () => {
    render(<FormField {...defaultProps} invalid errorMessage="Error occurred" />);
    expect(screen.getByText('Error occurred')).toBeInTheDocument();
    expect(screen.getByText('Error occurred')).toBeInstanceOf(HTMLDivElement);
  });

  it('renders status message when provided', () => {
    render(<FormField {...defaultProps} status="Status Message" />);
    expect(screen.getByText('Status Message')).toBeInTheDocument();
  });

  it('renders the input element inside the form field', () => {
    render(<FormField {...defaultProps} />);
    expect(screen.getByTestId('form-input')).toBeInTheDocument();
  });

  it('renders children elements', () => {
    render(
      <FormField {...defaultProps}>
        <div data-testid="child-element" />
      </FormField>,
    );
    expect(screen.getByTestId('child-element')).toBeInTheDocument();
  });

  it('passes other props on to the root element', () => {
    const { container } = render(
      <FormField {...defaultProps} aria-live="polite" data-testid="form-field" title="Veld" />,
    );

    const root = container.firstChild;
    expect(root).toBe(screen.getByTestId('form-field'));
    expect(root).toHaveAttribute('aria-live', 'polite');
    expect(root).toHaveAttribute('title', 'Veld');
  });

  it('can be hidden', () => {
    const { container } = render(<FormField {...defaultProps} hidden />);
    expect(container.firstChild).not.toBeVisible();
  });

  it('renders the description in an element with the descriptionId', () => {
    const { container } = render(<FormField {...defaultProps} description="Test Description" />);

    const description = container.querySelector('#description-id');
    expect(description).toBeInTheDocument();
    expect(description).toHaveTextContent('Test Description');
  });

  it('can be referenced by aria-describedby of the input', () => {
    render(
      <FormField
        {...defaultProps}
        description="Test Description"
        id="input-id"
        input={<input aria-describedby="description-id" id="input-id" />}
      />,
    );

    expect(screen.getByRole('textbox', { name: 'Test Label' })).toHaveAccessibleDescription('Test Description');
  });

  it('does not render an element with the descriptionId without description', () => {
    const { container } = render(<FormField {...defaultProps} />);
    expect(container.querySelector('#description-id')).not.toBeInTheDocument();
  });
  afterEach(() => cleanup());
});
