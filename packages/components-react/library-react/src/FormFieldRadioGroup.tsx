/**
 * @license EUPL-1.2
 * Copyright (c) 2026 Community for NL Design System
 */

import { RadioGroup } from '@rijkshuisstijl-community/radio-group-react/no-side-effects';
import { type FormFieldProps } from '@utrecht/component-library-react';
import clsx from 'clsx';
import { Children, PropsWithChildren, ReactNode, Ref, useId } from 'react';
import { FormField } from './FormField';
import { FormFieldGroupContext } from './FormFieldGroupContext';

export interface FormFieldRadioGroupProps extends FormFieldProps {
  errorMessage?: string;
  status?: ReactNode;
  description?: ReactNode;
  label?: ReactNode;
  /**
   * The `name` shared by all options in the group. Options without their own `name` use this one.
   * Defaults to a generated unique name.
   */
  name?: string;
  ref?: Ref<HTMLDivElement>;
}

const hasManyChildren = (children: ReactNode) => {
  return Children.count(children) > 1;
};

export const FormFieldRadioGroup = ({
  ref,
  label,
  description,
  errorMessage,
  input,
  status,
  invalid,
  dir,
  name,
  children,
  ...restProps
}: PropsWithChildren<FormFieldRadioGroupProps>) => {
  const id = useId();
  const descriptionId = useId();
  const statusId = useId();
  const errorMessageId = useId();
  const generatedName = useId();
  const groupName = name ?? generatedName;

  const inputComponent: ReactNode = (
    <div className="utrecht-form-field__input rhc-radio">
      <RadioGroup
        dir={dir}
        id={id}
        role={hasManyChildren(children) ? 'group' : undefined}
        aria-describedby={
          clsx({
            [descriptionId]: description,
            [errorMessageId]: invalid && errorMessage,
            [statusId]: status,
          }) || undefined
        }
      >
        <FormFieldGroupContext.Provider value={{ name: groupName }}>{children}</FormFieldGroupContext.Provider>
      </RadioGroup>
    </div>
  );

  return (
    <FormField
      description={description}
      descriptionId={descriptionId}
      errorMessage={errorMessage}
      errorMessageId={errorMessageId}
      input={input ?? inputComponent}
      invalid={invalid}
      label={label}
      ref={ref}
      status={status}
      statusId={statusId}
      {...restProps}
    />
  );
};

FormFieldRadioGroup.displayName = 'FormFieldRadioGroup';
