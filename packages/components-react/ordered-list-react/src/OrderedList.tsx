/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import {
  OrderedList as UtrechtOrderedList,
  OrderedListItem as UtrechtOrderedListItem,
} from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { OrderedListProps, OrderedListItemProps } from '@utrecht/component-library-react';

export const OrderedList = ({ className, ...restProps }: ComponentProps<typeof UtrechtOrderedList>) => (
  <UtrechtOrderedList className={clsx('rhc-ordered-list', className)} {...restProps} />
);

OrderedList.displayName = 'OrderedList';

export const OrderedListItem = ({ className, ...restProps }: ComponentProps<typeof UtrechtOrderedListItem>) => (
  <UtrechtOrderedListItem className={clsx('rhc-ordered-list__item', className)} {...restProps} />
);

OrderedListItem.displayName = 'OrderedListItem';
