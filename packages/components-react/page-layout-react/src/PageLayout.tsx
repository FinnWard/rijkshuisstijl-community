/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { PageLayout as UtrechtPageLayout } from '@utrecht/page-layout-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { PageLayoutProps } from '@utrecht/page-layout-react';

export const PageLayout = ({ className, ...restProps }: ComponentProps<typeof UtrechtPageLayout>) => (
  <UtrechtPageLayout className={clsx('rhc-page-layout', className)} {...restProps} />
);

PageLayout.displayName = 'PageLayout';
