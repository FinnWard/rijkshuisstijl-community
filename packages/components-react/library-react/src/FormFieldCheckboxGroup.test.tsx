import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FormFieldCheckboxGroup } from './FormFieldCheckboxGroup';
import { FormFieldCheckboxOption } from './FormFieldCheckboxOption';

describe('FormFieldCheckboxGroup', () => {
  it('renders successfully with required props', () => {
    render(
      <FormFieldCheckboxGroup label="Test Checkbox Group">
        <FormFieldCheckboxOption label="Option 1" />
        <FormFieldCheckboxOption label="Option 2" />
      </FormFieldCheckboxGroup>,
    );
    expect(screen.getByText('Test Checkbox Group')).toBeInTheDocument();
    expect(screen.getByLabelText('Option 1')).toBeInTheDocument();
    expect(screen.getByLabelText('Option 2')).toBeInTheDocument();
  });

  it('renders with description', () => {
    render(
      <FormFieldCheckboxGroup description="This is a description" label="Test Checkbox Group">
        <FormFieldCheckboxOption label="Option 1" />
      </FormFieldCheckboxGroup>,
    );
    expect(screen.getByText('This is a description')).toBeInTheDocument();
  });

  it('renders with error message when invalid', () => {
    render(
      <FormFieldCheckboxGroup invalid errorMessage="This field is required" label="Test Checkbox Group">
        <FormFieldCheckboxOption label="Option 1" />
      </FormFieldCheckboxGroup>,
    );
    expect(screen.getByText('This field is required')).toBeInTheDocument();
  });

  it('applies the correct role when there are multiple checkboxes', () => {
    const { container } = render(
      <FormFieldCheckboxGroup label="Test Checkbox Group">
        <FormFieldCheckboxOption label="Option 1" />
        <FormFieldCheckboxOption label="Option 2" />
      </FormFieldCheckboxGroup>,
    );
    expect(container.querySelector('[role="group"]')).toBeInTheDocument();
  });

  it('does not apply role when there is only one checkbox', () => {
    const { container } = render(
      <FormFieldCheckboxGroup label="Test Checkbox Group">
        <FormFieldCheckboxOption label="Option 1" />
      </FormFieldCheckboxGroup>,
    );
    expect(container.querySelector('[role="group"]')).not.toBeInTheDocument();
  });

  it('applies dir attribute to the component', () => {
    const { container } = render(
      <FormFieldCheckboxGroup dir="rtl" label="Test Checkbox Group">
        <FormFieldCheckboxOption label="Option 1" />
      </FormFieldCheckboxGroup>,
    );

    const renderedComponent = container.querySelector('div[dir="rtl"]');
    expect(renderedComponent).toBeInTheDocument();
  });

  it('forwards ref to FormField component', () => {
    const ref = vi.fn();
    render(
      <FormFieldCheckboxGroup label="Test Checkbox Group" ref={ref}>
        <FormFieldCheckboxOption label="Option 1" />
      </FormFieldCheckboxGroup>,
    );
    expect(ref).toHaveBeenCalled();
  });

  it('gives all checkboxes a shared generated name', () => {
    render(
      <FormFieldCheckboxGroup label="Group">
        <FormFieldCheckboxOption label="Option 1" />
        <FormFieldCheckboxOption label="Option 2" />
        <div>
          <FormFieldCheckboxOption label="Option 3" />
        </div>
      </FormFieldCheckboxGroup>,
    );
    const names = screen.getAllByRole('checkbox').map((input) => input.getAttribute('name'));
    expect(names).toHaveLength(3);
    expect(names[0]).toBeTruthy();
    expect(new Set(names).size).toBe(1);
  });

  it('gives every group its own generated name', () => {
    render(
      <>
        <FormFieldCheckboxGroup label="Group 1">
          <FormFieldCheckboxOption label="Option 1" />
        </FormFieldCheckboxGroup>
        <FormFieldCheckboxGroup label="Group 2">
          <FormFieldCheckboxOption label="Option 2" />
        </FormFieldCheckboxGroup>
      </>,
    );
    expect(screen.getByLabelText('Option 1').getAttribute('name')).not.toBe(
      screen.getByLabelText('Option 2').getAttribute('name'),
    );
  });

  it('uses the name prop as shared name', () => {
    render(
      <FormFieldCheckboxGroup label="Group" name="group-name">
        <FormFieldCheckboxOption label="Option 1" />
        <FormFieldCheckboxOption label="Option 2" />
      </FormFieldCheckboxGroup>,
    );
    for (const input of screen.getAllByRole('checkbox')) {
      expect(input).toHaveAttribute('name', 'group-name');
    }
  });

  it('lets the name of an option take precedence over the group name', () => {
    render(
      <FormFieldCheckboxGroup label="Group" name="group-name">
        <FormFieldCheckboxOption label="Option 1" name="own-name" />
        <FormFieldCheckboxOption label="Option 2" />
      </FormFieldCheckboxGroup>,
    );
    expect(screen.getByLabelText('Option 1')).toHaveAttribute('name', 'own-name');
    expect(screen.getByLabelText('Option 2')).toHaveAttribute('name', 'group-name');
  });

  it('does not put the name on the form field wrapper', () => {
    const { container } = render(
      <FormFieldCheckboxGroup label="Group" name="group-name">
        <FormFieldCheckboxOption label="Option 1" />
      </FormFieldCheckboxGroup>,
    );
    expect(container.querySelectorAll('[name="group-name"]')).toHaveLength(1);
  });
});

afterEach(() => cleanup());
