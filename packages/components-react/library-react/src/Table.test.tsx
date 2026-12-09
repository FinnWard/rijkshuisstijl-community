import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Table, TableBody, TableFooter, TableHeader, TableRow } from '.';

describe('Table', () => {
  it('renders a visible element', () => {
    const { container } = render(<Table />);

    const table = container.querySelector(':only-child');

    expect(table).toBeInTheDocument();
    expect(table).toBeVisible();
  });
});

afterEach(() => cleanup());

describe('Table class names', () => {
  it('renders the rhc class name on TableHeader', () => {
    const { container } = render(
      <Table>
        <TableHeader className="custom" />
      </Table>,
    );
    const element = container.querySelector('thead');
    expect(element).toHaveClass('rhc-table__header');
    expect(element).toHaveClass('utrecht-table__header');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on TableBody', () => {
    const { container } = render(
      <Table>
        <TableBody className="custom" />
      </Table>,
    );
    const element = container.querySelector('tbody');
    expect(element).toHaveClass('rhc-table__body');
    expect(element).toHaveClass('utrecht-table__body');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on TableFooter', () => {
    const { container } = render(
      <Table>
        <TableFooter className="custom" />
      </Table>,
    );
    const element = container.querySelector('tfoot');
    expect(element).toHaveClass('rhc-table__footer');
    expect(element).toHaveClass('utrecht-table__footer');
    expect(element).toHaveClass('custom');
  });

  it('renders the rhc class name on TableRow', () => {
    const { container } = render(
      <Table>
        <TableBody>
          <TableRow className="custom" />
        </TableBody>
      </Table>,
    );
    const element = container.querySelector('tr');
    expect(element).toHaveClass('rhc-table__row');
    expect(element).toHaveClass('utrecht-table__row');
    expect(element).toHaveClass('custom');
  });
});
