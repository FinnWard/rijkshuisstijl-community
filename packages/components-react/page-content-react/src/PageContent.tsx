/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { PageContent as UtrechtPageContent } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { PageContentProps } from '@utrecht/component-library-react';

export const PageContent = ({ className, ...restProps }: ComponentProps<typeof UtrechtPageContent>) => (
  <UtrechtPageContent className={clsx('rhc-page-content', className)} {...restProps} />
);

PageContent.displayName = 'PageContent';
