/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { ColumnLayout as UtrechtColumnLayout } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { ColumnLayoutProps } from '@utrecht/component-library-react';

export const ColumnLayout = ({ className, ...restProps }: ComponentProps<typeof UtrechtColumnLayout>) => (
  <UtrechtColumnLayout className={clsx('rhc-column-layout', className)} {...restProps} />
);

ColumnLayout.displayName = 'ColumnLayout';
