/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { HeadingGroup as UtrechtHeadingGroup } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { HeadingGroupProps } from '@utrecht/component-library-react';

export const HeadingGroup = ({ className, ...restProps }: ComponentProps<typeof UtrechtHeadingGroup>) => (
  <UtrechtHeadingGroup className={clsx('rhc-heading-group', className)} {...restProps} />
);

HeadingGroup.displayName = 'HeadingGroup';
