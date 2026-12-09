/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import {
  Table as UtrechtTable,
  TableBody as UtrechtTableBody,
  TableFooter as UtrechtTableFooter,
  TableHeader as UtrechtTableHeader,
  TableRow as UtrechtTableRow,
} from '@utrecht/component-library-react';
import clsx from 'clsx';
import { ComponentProps } from 'react';

export type {
  TableProps,
  TableHeaderProps,
  TableRowProps,
  TableBodyProps,
  TableFooterProps,
} from '@utrecht/component-library-react';

export const Table = ({ className, ...restProps }: ComponentProps<typeof UtrechtTable>) => {
  return <UtrechtTable className={clsx('rhc-table', className)} {...restProps} />;
};

Table.displayName = 'Table';

export const TableHeader = ({ className, ...restProps }: ComponentProps<typeof UtrechtTableHeader>) => (
  <UtrechtTableHeader className={clsx('rhc-table__header', className)} {...restProps} />
);

TableHeader.displayName = 'TableHeader';

export const TableRow = ({ className, ...restProps }: ComponentProps<typeof UtrechtTableRow>) => (
  <UtrechtTableRow className={clsx('rhc-table__row', className)} {...restProps} />
);

TableRow.displayName = 'TableRow';

export const TableBody = ({ className, ...restProps }: ComponentProps<typeof UtrechtTableBody>) => (
  <UtrechtTableBody className={clsx('rhc-table__body', className)} {...restProps} />
);

TableBody.displayName = 'TableBody';

export const TableFooter = ({ className, ...restProps }: ComponentProps<typeof UtrechtTableFooter>) => (
  <UtrechtTableFooter className={clsx('rhc-table__footer', className)} {...restProps} />
);

TableFooter.displayName = 'TableFooter';
