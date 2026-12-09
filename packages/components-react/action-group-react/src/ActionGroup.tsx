/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { ActionGroup as UtrechtActionGroup } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { ActionGroupProps } from '@utrecht/component-library-react';

export const ActionGroup = ({ className, ...restProps }: ComponentProps<typeof UtrechtActionGroup>) => (
  <UtrechtActionGroup className={clsx('rhc-action-group', className)} {...restProps} />
);

ActionGroup.displayName = 'ActionGroup';
