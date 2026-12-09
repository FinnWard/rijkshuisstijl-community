/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { PageBody as UtrechtPageBody } from '@utrecht/page-body-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { PageBodyProps } from '@utrecht/page-body-react';

export const PageBody = ({ className, ...restProps }: ComponentProps<typeof UtrechtPageBody>) => (
  <UtrechtPageBody className={clsx('rhc-page-body', className)} {...restProps} />
);

PageBody.displayName = 'PageBody';
