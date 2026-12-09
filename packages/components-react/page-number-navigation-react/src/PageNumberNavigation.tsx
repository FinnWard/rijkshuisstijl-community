/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { Pagination as AmsterdamPagination, type PaginationProps } from '@amsterdam/design-system-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type PageNumberNavigationProps = PaginationProps;

export const PageNumberNavigation = ({ className, ...restProps }: ComponentProps<typeof AmsterdamPagination>) => (
  <AmsterdamPagination className={clsx('rhc-page-number-navigation', className)} {...restProps} />
);

PageNumberNavigation.displayName = 'PageNumberNavigation';
