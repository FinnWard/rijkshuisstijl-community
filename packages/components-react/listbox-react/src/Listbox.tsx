/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import {
  Listbox as UtrechtListbox,
  ListboxOption as UtrechtListboxOption,
  ListboxOptionGroup as UtrechtListboxOptionGroup,
} from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps } from 'react';

export type { ListboxProps, ListboxOptionProps, ListboxOptionGroupProps } from '@utrecht/component-library-react';

export const Listbox = ({ className, ...restProps }: ComponentProps<typeof UtrechtListbox>) => (
  <UtrechtListbox className={clsx('rhc-listbox', className)} {...restProps} />
);

Listbox.displayName = 'Listbox';

export const ListboxOption = ({ className, ...restProps }: ComponentProps<typeof UtrechtListboxOption>) => (
  <UtrechtListboxOption className={clsx('rhc-listbox__option', className)} {...restProps} />
);

ListboxOption.displayName = 'ListboxOption';

export const ListboxOptionGroup = ({ className, ...restProps }: ComponentProps<typeof UtrechtListboxOptionGroup>) => (
  <UtrechtListboxOptionGroup
    className={clsx('utrecht-listbox__group', 'rhc-listbox__group', className)}
    {...restProps}
  />
);

ListboxOptionGroup.displayName = 'ListboxOptionGroup';
