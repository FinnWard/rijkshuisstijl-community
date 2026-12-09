/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { Body as UtrechtBody } from '@utrecht/body-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { BodyBodyProps, DivBodyProps } from '@utrecht/body-react';

export const Body = ({ className, ...restProps }: ComponentProps<typeof UtrechtBody>) => (
  <UtrechtBody className={clsx('rhc-body', className)} {...restProps} />
);

Body.displayName = 'Body';
