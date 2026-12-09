import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FormFieldRadio } from './FormFieldRadio';
import { FormFieldRadioGroup } from './FormFieldRadioGroup';

describe('FormFieldRadioGroup', () => {
  it('renders successfully with required props', () => {
    render(
      <FormFieldRadioGroup label="Test Radio Group">
        <FormFieldRadio label="Option 1" />
        <FormFieldRadio label="Option 2" />
      </FormFieldRadioGroup>,
    );
    expect(screen.getByText('Test Radio Group')).toBeInTheDocument();
    expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
    expect(screen.getByLabelText('Option 2')).toBeInTheDocument();
  });

  it('renders with description', () => {
    render(
      <FormFieldRadioGroup description="This is a description" label="Test Radio Group">
        <FormFieldRadio label="Option 1" />
      </FormFieldRadioGroup>,
    );
    expect(screen.getByText('This is a description')).toBeInTheDocument();
  });

  it('renders with error message when invalid', () => {
    render(
      <FormFieldRadioGroup invalid errorMessage="This field is required" label="Test Radio Group">
        <FormFieldRadio label="Option 1" />
      </FormFieldRadioGroup>,
    );
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('applies the correct role when there are multiple radios', () => {
    const { container } = render(
      <FormFieldRadioGroup label="Test Radio Group">
        <FormFieldRadio label="Option 1" />
        <FormFieldRadio label="Option 2" />
      </FormFieldRadioGroup>,
    );
    expect(container.querySelector('[role="group"]')).toBeInTheDocument();
  });

  it('does not apply role when there is only one radio', () => {
    const { container } = render(
      <FormFieldRadioGroup label="Test Radio Group">
        <FormFieldRadio label="Option 1" />
      </FormFieldRadioGroup>,
    );
    expect(container.querySelector('[role="group"]')).not.toBeInTheDocument();
  });

  it('applies dir attribute to the component', () => {
    const { container } = render(
      <FormFieldRadioGroup dir="rtl" label="Test Radio Group">
        <FormFieldRadio label="Option 1" />
      </FormFieldRadioGroup>,
    );
    expect(container.querySelector('[dir="rtl"]')).toBeInTheDocument();
  });

  it('forwards ref to FormField component', () => {
    const ref = vi.fn();
    render(
      <FormFieldRadioGroup label="Test Radio Group" ref={ref}>
        <FormFieldRadio label="Option 1" />
      </FormFieldRadioGroup>,
    );
    expect(ref).not.toBeNull();
  });

  it('gives all radios a shared generated name', () => {
    render(
      <FormFieldRadioGroup label="Group">
        <FormFieldRadio label="Option 1" />
        <FormFieldRadio label="Option 2" />
        <div>
          <FormFieldRadio label="Option 3" />
        </div>
      </FormFieldRadioGroup>,
    );
    const names = screen.getAllByRole('radio').map((input) => input.getAttribute('name'));
    expect(names).toHaveLength(3);
    expect(names[0]).toBeTruthy();
    expect(new Set(names).size).toBe(1);
  });

  it('gives every group its own generated name', () => {
    render(
      <>
        <FormFieldRadioGroup label="Group 1">
          <FormFieldRadio label="Option 1" />
        </FormFieldRadioGroup>
        <FormFieldRadioGroup label="Group 2">
          <FormFieldRadio label="Option 2" />
        </FormFieldRadioGroup>
      </>,
    );
    expect(screen.getByLabelText('Option 1').getAttribute('name')).not.toBe(
      screen.getByLabelText('Option 2').getAttribute('name'),
    );
  });

  it('uses the name prop as shared name', () => {
    render(
      <FormFieldRadioGroup label="Group" name="group-name">
        <FormFieldRadio label="Option 1" />
        <FormFieldRadio label="Option 2" />
      </FormFieldRadioGroup>,
    );
    for (const input of screen.getAllByRole('radio')) {
      expect(input).toHaveAttribute('name', 'group-name');
    }
  });

  it('lets the name of an option take precedence over the group name', () => {
    render(
      <FormFieldRadioGroup label="Group" name="group-name">
        <FormFieldRadio label="Option 1" name="own-name" />
        <FormFieldRadio label="Option 2" />
      </FormFieldRadioGroup>,
    );
    expect(screen.getByLabelText('Option 1')).toHaveAttribute('name', 'own-name');
    expect(screen.getByLabelText('Option 2')).toHaveAttribute('name', 'group-name');
  });

  it('does not put the name on the form field wrapper', () => {
    const { container } = render(
      <FormFieldRadioGroup label="Group" name="group-name">
        <FormFieldRadio label="Option 1" />
      </FormFieldRadioGroup>,
    );
    expect(container.querySelectorAll('[name="group-name"]')).toHaveLength(1);
  });
});

afterEach(() => cleanup());
