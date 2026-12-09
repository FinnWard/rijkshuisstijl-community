/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import clsx from 'clsx';
import { HTMLAttributes, ReactNode, Ref } from 'react';

import '@rijkshuisstijl-community/page-header-css';

export interface PageHeaderProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  ref?: Ref<HTMLElement>;
}

export const PageHeader = ({ children, className, ref, ...restProps }: PageHeaderProps) => (
  <header className={clsx('rhc-page-header', className)} ref={ref} {...restProps}>
    {children}
  </header>
);

PageHeader.displayName = 'PageHeader';
