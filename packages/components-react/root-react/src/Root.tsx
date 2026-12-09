/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { Root as UtrechtRoot } from '@utrecht/root-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { DivRootProps, HtmlRootProps } from '@utrecht/root-react';

export const Root = ({ className, ...restProps }: ComponentProps<typeof UtrechtRoot>) => (
  <UtrechtRoot className={clsx('rhc-root', className)} {...restProps} />
);

Root.displayName = 'Root';
