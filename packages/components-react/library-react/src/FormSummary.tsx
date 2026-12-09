/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import {
  DataList as UtrechtDataList,
  DataListActions as UtrechtDataListActions,
  DataListItem as UtrechtDataListItem,
  DataListKey as UtrechtDataListKey,
  DataListValue as UtrechtDataListValue,
} from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { DataListProps as FormSummaryProps } from '@utrecht/component-library-react';
export type { DataListItemProps as FormSummaryItemProps } from '@utrecht/component-library-react';
export type { DataListKeyProps as FormSummaryKeyProps } from '@utrecht/component-library-react';
export type { DataListValueProps as FormSummaryValueProps } from '@utrecht/component-library-react';
export type { DataListActionsProps as FormSummaryActionsProps } from '@utrecht/component-library-react';

export const FormSummary = ({ className, ...restProps }: ComponentProps<typeof UtrechtDataList>) => (
  <UtrechtDataList className={clsx('rhc-form-summary', className)} {...restProps} />
);

FormSummary.displayName = 'FormSummary';

export const FormSummaryItem = ({ className, ...restProps }: ComponentProps<typeof UtrechtDataListItem>) => (
  <UtrechtDataListItem className={clsx('rhc-form-summary__item', className)} {...restProps} />
);

FormSummaryItem.displayName = 'FormSummaryItem';

export const FormSummaryKey = ({ className, ...restProps }: ComponentProps<typeof UtrechtDataListKey>) => (
  <UtrechtDataListKey className={clsx('rhc-form-summary__key', className)} {...restProps} />
);

FormSummaryKey.displayName = 'FormSummaryKey';

export const FormSummaryValue = ({ className, ...restProps }: ComponentProps<typeof UtrechtDataListValue>) => (
  <UtrechtDataListValue className={clsx('rhc-form-summary__value', className)} {...restProps} />
);

FormSummaryValue.displayName = 'FormSummaryValue';

export const FormSummaryActions = ({ className, ...restProps }: ComponentProps<typeof UtrechtDataListActions>) => (
  <UtrechtDataListActions className={clsx('rhc-form-summary__actions', className)} {...restProps} />
);

FormSummaryActions.displayName = 'FormSummaryActions';
