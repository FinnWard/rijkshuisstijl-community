/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import {
  Fieldset as UtrechtFieldSet,
  FieldsetLegend as UtrechtFieldsetLegend,
  FieldsetProps as UtrechtFieldsetProps,
} from '@utrecht/component-library-react';
import clsx from 'clsx';
import { type ComponentProps, PropsWithChildren, ReactNode, Ref } from 'react';

export type { FieldsetLegendProps } from '@utrecht/component-library-react';

export const FieldsetLegend = ({ className, ...restProps }: ComponentProps<typeof UtrechtFieldsetLegend>) => (
  <UtrechtFieldsetLegend className={clsx('rhc-fieldset__legend', className)} {...restProps} />
);

FieldsetLegend.displayName = 'FieldsetLegend';

export interface FieldsetProps extends UtrechtFieldsetProps {
  ref?: Ref<HTMLDivElement>;
  element?: string | 'div' | 'fieldset';
  legend?: ReactNode;
  legendId?: string;
  section?: boolean;
}

export const Fieldset = ({
  ref,
  children,
  className,
  legend,
  legendId,
  section,
  disabled,
  invalid,
  ...restProps
}: PropsWithChildren<FieldsetProps>) => {
  return (
    <UtrechtFieldSet
      ref={ref}
      {...restProps}
      className={clsx(
        'rhc-fieldset',
        {
          'rhc-fieldset--section': section,
          'utrecht-form-fieldset--section': section,
        },
        className,
      )}
    >
      {legend && (
        <FieldsetLegend
          id={legendId}
          className={clsx({
            'rhc-fieldset__legend--disabled': disabled,
            'rhc-fieldset__legend--invalid': invalid,
            'utrecht-form-fieldset__legend--disabled': disabled,
            'utrecht-form-fieldset__legend--invalid': invalid,
          })}
        >
          {legend}
        </FieldsetLegend>
      )}
      {children}
    </UtrechtFieldSet>
  );
};
