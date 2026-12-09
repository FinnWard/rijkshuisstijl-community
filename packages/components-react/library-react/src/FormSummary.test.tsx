import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FormSummary, FormSummaryActions, FormSummaryItem, FormSummaryKey, FormSummaryValue } from '.';

describe('FormSummary', () => {
  it('renders a visible element', () => {
    const { container } = render(<FormSummary />);

    const formSummary = container.querySelector(':only-child');

    expect(formSummary).toBeInTheDocument();
    expect(formSummary).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('FormSummary class names', () => {
  it('renders the rhc class name on FormSummary', () => {
    const { container } = render(<FormSummary className="custom" />);
    const element = container.querySelector(':only-child');
    expect(element).toHaveClass('rhc-form-summary');
    expect(element).toHaveClass('utrecht-data-list');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on FormSummaryItem', () => {
    const { container } = render(
      <FormSummary>
        <FormSummaryItem className="custom" />
      </FormSummary>,
    );
    const element = container.querySelector('.utrecht-data-list__item');
    expect(element).toHaveClass('rhc-form-summary__item');
    expect(element).toHaveClass('utrecht-data-list__item');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on FormSummaryKey', () => {
    const { container } = render(
      <FormSummary>
        <FormSummaryItem>
          <FormSummaryKey className="custom" />
        </FormSummaryItem>
      </FormSummary>,
    );
    const element = container.querySelector('dt');
    expect(element).toHaveClass('rhc-form-summary__key');
    expect(element).toHaveClass('utrecht-data-list__item-key');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on FormSummaryValue', () => {
    const { container } = render(
      <FormSummary>
        <FormSummaryItem>
          <FormSummaryValue className="custom" />
        </FormSummaryItem>
      </FormSummary>,
    );
    const element = container.querySelector('dd');
    expect(element).toHaveClass('rhc-form-summary__value');
    expect(element).toHaveClass('utrecht-data-list__item-value');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on FormSummaryActions', () => {
    const { container } = render(
      <FormSummary>
        <FormSummaryItem>
          <FormSummaryActions className="custom" />
        </FormSummaryItem>
      </FormSummary>,
    );
    const element = container.querySelector('dd');
    expect(element).toHaveClass('rhc-form-summary__actions');
    expect(element).toHaveClass('utrecht-data-list__actions');
    expect(element).toHaveClass('custom');
  });
});
