/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { UnorderedListItem as UtrechtUnorderedListItem } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { UnorderedListItemProps } from '@utrecht/component-library-react';

export const UnorderedListItem = ({ className, ...restProps }: ComponentProps<typeof UtrechtUnorderedListItem>) => (
  <UtrechtUnorderedListItem className={clsx('rhc-unordered-list__item', className)} {...restProps} />
);

UnorderedListItem.displayName = 'UnorderedListItem';
