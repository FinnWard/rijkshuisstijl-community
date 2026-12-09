/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { LinkButton as UtrechtLinkButton } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { LinkButtonProps } from '@utrecht/component-library-react';

export const LinkButton = ({ className, ...restProps }: ComponentProps<typeof UtrechtLinkButton>) => (
  <UtrechtLinkButton className={clsx('rhc-link-button', className)} {...restProps} />
);

LinkButton.displayName = 'LinkButton';
