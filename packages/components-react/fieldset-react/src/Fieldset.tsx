/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

export { FieldsetLegend, type FieldsetLegendProps } from '@utrecht/component-library-react';
import { FieldsetLegend, FieldsetProps as UtrechtFieldsetProps } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { PropsWithChildren, ReactNode, Ref } from 'react';

export interface FieldsetProps extends UtrechtFieldsetProps {
  ref?: Ref<HTMLDivElement>;
  element?: string | 'div' | 'fieldset';
  legend?: ReactNode;
  legendId?: string;
  section?: boolean;
}

// Uses the same markup as the Utrecht Fieldset, but always sets `aria-invalid` on the `<fieldset>` element:
// the Utrecht component only does so for `role="radiogroup"`.
export const Fieldset = ({
  ref,
  'aria-describedby': ariaDescribedby,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  children,
  className,
  disabled,
  form,
  invalid,
  legend,
  legendId,
  name,
  required,
  role,
  section,
  ...restProps
}: PropsWithChildren<FieldsetProps>) => {
  return (
    <div
      {...restProps}
      ref={ref}
      className={clsx(
        'utrecht-form-fieldset',
        {
          'utrecht-form-fieldset--disabled': disabled,
          'utrecht-form-fieldset--invalid': invalid,
          'utrecht-form-fieldset--section': section,
        },
        className,
      )}
    >
      <fieldset
        aria-describedby={ariaDescribedby}
        aria-invalid={invalid || undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-required={role === 'radiogroup' ? required || undefined : undefined}
        className="utrecht-form-fieldset__fieldset utrecht-form-fieldset--html-fieldset"
        disabled={disabled}
        form={form}
        name={name}
        role={role}
      >
        {legend && (
          <FieldsetLegend
            id={legendId}
            className={clsx({
              'utrecht-form-fieldset__legend--disabled': disabled,
              'utrecht-form-fieldset__legend--invalid': invalid,
            })}
          >
            {legend}
          </FieldsetLegend>
        )}
        {children}
      </fieldset>
    </div>
  );
};
