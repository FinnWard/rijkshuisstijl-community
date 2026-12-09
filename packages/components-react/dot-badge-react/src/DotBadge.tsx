/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import clsx from 'clsx';
import { AriaRole, HTMLAttributes, PropsWithChildren, ReactNode, Ref } from 'react';

export interface DotBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'role'> {
  label: ReactNode;
  /**
   * Defaults to `status`. Pass another role to override it, or `null` to render no role at all.
   */
  role?: AriaRole | null;
  ref?: Ref<HTMLSpanElement>;
}

export const DotBadge = ({
  children,
  className,
  label,
  role = 'status',
  ref,
  ...restProps
}: PropsWithChildren<DotBadgeProps>) => {
  return (
    <span className={clsx('rhc-dot-badge', className)} ref={ref} role={role ?? undefined} {...restProps}>
      <span className="rhc-dot-badge__sr-only" data-testid="rhc-dot-badge__sr-label">
        {label}
      </span>
      <svg fill="none" height="12" viewBox="0 0 12 12" width="12" xmlns="http://www.w3.org/2000/svg">
        <rect fill="currentColor" height="12" rx="6" width="12" />
      </svg>
      {children}
    </span>
  );
};

DotBadge.displayName = 'DotBadge';
